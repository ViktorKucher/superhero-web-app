import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  ParseFilePipeBuilder,
  HttpStatus,
} from '@nestjs/common';
import { SuperheroService } from './superhero.service';
import { FileService } from 'src/file/file.service';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

@Controller('superhero')
export class SuperheroController {
  constructor(
    private readonly superheroService: SuperheroService,
    private readonly fileService: FileService,
  ) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nickname: { type: 'string' },
        realName: { type: 'string' },
        originDescription: { type: 'string' },
        catchPhrase: { type: 'string' },
        superpowers: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of superpowers',
        },
        images: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor('images'))
  async create(
    @Body() createSuperheroDto: CreateSuperheroDto,
    @UploadedFiles(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({ fileType: 'image/*' })
        .build({ errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY }),
    )
    images: Express.Multer.File[],
  ) {
    await this.superheroService.create(createSuperheroDto, images);
    return { message: 'Superhero created successfully' };
  }

  @Get('all')
  findAll() {
    return this.superheroService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.superheroService.findOne(+id);
  }

  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nickname: { type: 'string' },
        realName: { type: 'string' },
        originDescription: { type: 'string' },
        catchPhrase: { type: 'string' },
        superpowers: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of superpowers',
        },
        images: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor('images'))
  async update(
    @Param('id') id: string,
    @Body() updateSuperheroDto: UpdateSuperheroDto,
    @UploadedFiles(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({ fileType: 'image/*' })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
          fileIsRequired: false,
        }),
    )
    images: Express.Multer.File[],
  ) {
    console.log('Update DTO:', updateSuperheroDto.removeImages);
    await this.superheroService.update(+id, updateSuperheroDto, images);
    return { message: 'Superhero updated successfully' };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.superheroService.remove(+id);
    return { message: 'Superhero removed successfully' };
  }

  @Delete('/images/:imageId')
  async removeImage(@Param('imageId') imageId: string) {
    await this.superheroService.removeImage(+imageId);
    return { message: 'Image removed successfully' };
  }

  @Delete('/superpowers/:superpowerId')
  async removeSuperpower(@Param('superpowerId') superpowerId: string) {
    await this.superheroService.removeSuperpower(+superpowerId);
    return { message: 'Superpower removed successfully' };
  }
}
