import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { SuperheroService } from './superhero.service';
import { Superhero } from './entities/superhero.entity';
import { Superpower } from './entities/superpowers.entity';
import { SuperheroImage } from './entities/superhero_images.entity';
import { FileService } from 'src/file/file.service';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';

describe('SuperheroService', () => {
  let service: SuperheroService;
  let superheroRepo: Repository<Superhero>;
  let fileService: FileService;

  const mockRepository = () => ({
    create: jest.fn().mockImplementation((dto: unknown) => dto),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
  });

  const mockFileService = {
    upload: jest.fn().mockReturnValue(['image1.jpg', 'image2.jpg']),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SuperheroService,
        { provide: FileService, useValue: mockFileService },
        { provide: getRepositoryToken(Superhero), useFactory: mockRepository },
        { provide: getRepositoryToken(Superpower), useFactory: mockRepository },
        {
          provide: getRepositoryToken(SuperheroImage),
          useFactory: mockRepository,
        },
      ],
    }).compile();

    service = module.get<SuperheroService>(SuperheroService);
    superheroRepo = module.get<Repository<Superhero>>(
      getRepositoryToken(Superhero),
    );
    fileService = module.get<FileService>(FileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should successfully create a superhero', async () => {
      const dto: CreateSuperheroDto = {
        nickname: 'Superman',
        realName: 'Clark Kent',
        originDescription: 'From Krypton',
        catchPhrase: 'Up and away',
        superpowers: ['Flight'],
      };
      const files = [] as Express.Multer.File[];

      const expectedHero = {
        ...dto,
        superpowers: [{ powerName: 'Flight' }],
        images: [{ imageUrl: 'image1.jpg' }, { imageUrl: 'image2.jpg' }],
      } as Superhero;

      jest.spyOn(superheroRepo, 'save').mockResolvedValue(expectedHero);

      const result = await service.create(dto, files);

      expect(fileService.upload).toHaveBeenCalledWith(files);
      expect(result).toEqual(expectedHero);
    });
  });

  describe('findAll', () => {
    it('should return all superheroes with relations', async () => {
      const heroes = [{ id: 1, nickname: 'Batman' }];
      jest
        .spyOn(superheroRepo, 'find')
        .mockResolvedValue(heroes as Superhero[]);

      const result = await service.findAll();

      expect(superheroRepo.find).toHaveBeenCalledWith({
        relations: ['superpowers', 'images'],
      });
      expect(result).toEqual(heroes);
    });
  });

  describe('findOne', () => {
    it('should return a hero if found', async () => {
      const hero = { id: 1, nickname: 'Flash' };
      jest.spyOn(superheroRepo, 'findOne').mockResolvedValue(hero as Superhero);

      const result = await service.findOne(1);

      expect(result).toEqual(hero);
    });
  });

  describe('update', () => {
    it('should throw NotFoundException if hero does not exist', async () => {
      jest.spyOn(superheroRepo, 'findOne').mockResolvedValue(null);

      await expect(service.update(99, {}, [])).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should update hero and handle image removal', async () => {
      const existingHero = {
        id: 1,
        nickname: 'Old Name',
        images: [{ id: 10, imageUrl: 'old-pic.jpg' }],
      } as Superhero;

      const updateDto: UpdateSuperheroDto = {
        nickname: 'New Name',
        removeImages: ['10'],
      };

      jest.spyOn(superheroRepo, 'findOne').mockResolvedValue(existingHero);

      jest
        .spyOn(superheroRepo, 'save')
        .mockImplementation((hero) => Promise.resolve(hero as Superhero));

      const result = await service.update(1, updateDto, []);

      expect(result.nickname).toBe('New Name');
      expect(fileService.delete).toHaveBeenCalledWith('old-pic.jpg');
      expect(result.images).toHaveLength(0);
    });
  });

  describe('remove', () => {
    it('should call delete on repository', async () => {
      await service.remove(1);
      expect(superheroRepo.delete).toHaveBeenCalledWith(1);
    });
  });
});
