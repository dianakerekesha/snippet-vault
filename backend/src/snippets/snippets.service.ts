import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSnippetDto } from './dto/create-snippet.dto';
import { UpdateSnippetDto } from './dto/update-snippet.dto';
import { Snippet, SnippetDocument } from './snippet.schema';

@Injectable()
export class SnippetsService {
  constructor(
    @InjectModel(Snippet.name) private snippetModel: Model<SnippetDocument>,
  ) {}

  async create(createSnippetDto: CreateSnippetDto): Promise<Snippet> {
    const createdSnippet = new this.snippetModel(createSnippetDto);
    return createdSnippet.save();
  }

  async findAll(query: {
    q?: string;
    search?: string;
    tag?: string;
    page?: string;
    limit?: string;
  }) {
    const { q, search, tag, page = '1', limit = '10' } = query;
    const searchQuery = q ?? search;

    const filter: Record<string, any> = {};

    if (searchQuery) {
      filter.$text = { $search: searchQuery };
    }

    if (tag) {
      filter.tags = tag;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const items = await this.snippetModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .exec();

    const total = await this.snippetModel.countDocuments(filter);

    return {
      items,
      total,
      page: Number(page),
      lastPage: Math.ceil(total / Number(limit)),
    };
  }

  async findOne(id: string): Promise<Snippet> {
    const snippet = await this.snippetModel.findById(id).exec();
    if (!snippet) {
      throw new NotFoundException(`Сніпет з ID ${id} не знайдено`);
    }
    return snippet;
  }

  async update(
    id: string,
    updateSnippetDto: UpdateSnippetDto,
  ): Promise<Snippet> {
    const updatedSnippet = await this.snippetModel
      .findByIdAndUpdate(id, updateSnippetDto, { new: true })
      .exec();
    if (!updatedSnippet) {
      throw new NotFoundException(
        `Сніпет з ID ${id} не знайдено для оновлення`,
      );
    }
    return updatedSnippet;
  }

  async remove(id: string) {
    const result = await this.snippetModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(
        `Сніпет з ID ${id} не знайдено для видалення`,
      );
    }
    return { success: true };
  }
}
