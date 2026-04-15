import { Test, TestingModule } from '@nestjs/testing';
import { SnippetsController } from './snippets.controller';
import { SnippetsService } from './snippets.service';

describe('SnippetsController', () => {
  let controller: SnippetsController;
  let snippetsService: Partial<SnippetsService>;

  beforeEach(async () => {
    snippetsService = {
      findAll: jest
        .fn()
        .mockResolvedValue({ items: [], total: 0, page: 1, lastPage: 0 }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [SnippetsController],
      providers: [
        {
          provide: SnippetsService,
          useValue: snippetsService,
        },
      ],
    }).compile();

    controller = module.get<SnippetsController>(SnippetsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should pass search query to service when using search alias', async () => {
    await controller.findAll(
      undefined,
      'test search',
      undefined,
      undefined,
      undefined,
    );

    expect(snippetsService.findAll).toHaveBeenCalledWith({
      q: 'test search',
      tag: undefined,
      page: undefined,
      limit: undefined,
    });
  });
});
