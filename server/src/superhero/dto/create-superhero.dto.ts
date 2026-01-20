import { Transform, TransformFnParams } from 'class-transformer';
import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateSuperheroDto {
  @IsString()
  nickname: string;

  @IsString()
  @IsNotEmpty()
  realName: string;

  @IsString()
  @IsNotEmpty()
  originDescription: string;

  @IsString()
  @IsNotEmpty()
  catchPhrase: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  @Transform(({ value }: TransformFnParams): string[] => {
    if (typeof value === 'string') return value.split(',').map((v) => v.trim());
    return value;
  })
  superpowers: string[];
}
