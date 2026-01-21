import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Superhero } from './entities/superhero.entity';
import { Repository } from 'typeorm';
import { Superpower } from './entities/superpowers.entity';
import { SuperheroImage } from './entities/superhero_images.entity';
import { FileService } from 'src/file/file.service';

@Injectable()
export class SuperheroService {
  constructor(
    @InjectRepository(Superhero)
    private readonly superheroRepository: Repository<Superhero>,
    @InjectRepository(Superpower)
    private readonly superpowerRepository: Repository<Superpower>,
    @InjectRepository(SuperheroImage)
    private readonly superheroImagesRepository: Repository<SuperheroImage>,
    private readonly fileService: FileService,
  ) {}

  async create(
    createSuperheroDto: CreateSuperheroDto,
    images: Express.Multer.File[],
  ) {
    const imageUrls = this.fileService.upload(images);
    const superpowersInput = createSuperheroDto.superpowers || [];

    const superhero = this.superheroRepository.create({
      nickname: createSuperheroDto.nickname,
      realName: createSuperheroDto.realName,
      originDescription: createSuperheroDto.originDescription,
      catchPhrase: createSuperheroDto.catchPhrase,
      superpowers: superpowersInput.map((powerName) => ({ powerName })),
      images: imageUrls.map((imageUrl) => ({ imageUrl })),
    });

    return await this.superheroRepository.save(superhero);
  }

  findAll() {
    return this.superheroRepository.find({
      relations: ['superpowers', 'images'],
    });
  }

  findOne(id: number) {
    return this.superheroRepository.findOne({
      where: { id },
      relations: ['superpowers', 'images'],
    });
  }

  async update(
    id: number,
    updateSuperheroDto: UpdateSuperheroDto,
    images: Express.Multer.File[],
  ) {
    const superhero = await this.superheroRepository.findOne({
      where: { id },
      relations: ['superpowers', 'images'],
    });

    if (!superhero) {
      throw new NotFoundException(`Superhero with ID ${id} not found`);
    }

    const { superpowers, removeImages, ...userData } = updateSuperheroDto;
    Object.assign(superhero, userData);
    if (superpowers) {
      superhero.superpowers = superpowers.map((powerName) =>
        this.superpowerRepository.create({ powerName }),
      );
    }
    if (removeImages?.length) {
      removeImages.forEach((imageId) => {
        const image = superhero.images.find((img) => img.id === +imageId);
        if (image) {
          this.fileService.delete(image.imageUrl);
          superhero.images = superhero.images.filter(
            (img) => img.id !== +imageId,
          );
        }
      });
    }
    if (images && images.length > 0) {
      const imageUrls = this.fileService.upload(images);
      const newImages = imageUrls.map((imageUrl) =>
        this.superheroImagesRepository.create({ imageUrl }),
      );
      superhero.images = [...superhero.images, ...newImages];
    }
    return this.superheroRepository.save(superhero);
  }

  remove(id: number) {
    return this.superheroRepository.delete(id);
  }

  async removeImage(imageId: number) {
    const image = await this.superheroImagesRepository.findOne({
      where: { id: imageId },
    });
    if (image) {
      this.fileService.delete(image.imageUrl);
    }
    return this.superheroImagesRepository.delete({ id: imageId });
  }
  async removeSuperpower(superpowerId: number) {
    return this.superpowerRepository.delete({ id: superpowerId });
  }
}
