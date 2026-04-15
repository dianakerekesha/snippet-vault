import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsEnum,
  IsOptional,
} from 'class-validator';

export class CreateSnippetDto {
  @IsString()
  @IsNotEmpty({ message: 'Заголовок не може бути порожнім' })
  title!: string;

  @IsString()
  @IsNotEmpty({ message: 'Контент не може бути порожнім' })
  content!: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags: string[] = [];

  @IsEnum(['link', 'note', 'command'], {
    message: 'Тип має бути: link, note або command',
  })
  type!: string;
}
