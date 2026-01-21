import { PartialType } from '@nestjs/mapped-types';
import { CreateSuperheroDto } from './create-superhero.dto';
import { IsArray, IsOptional, IsString } from 'class-validator';
import { Transform, TransformFnParams } from 'class-transformer';

export class UpdateSuperheroDto extends PartialType(CreateSuperheroDto) {
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  @Transform(({ value }: TransformFnParams): string[] => {
    if (typeof value === 'string') return value.split(',').map((v) => v.trim());
    return value;
  })
  removeImages?: string[];
}
