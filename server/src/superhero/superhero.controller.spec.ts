import { Test, TestingModule } from '@nestjs/testing';
import { SuperheroController } from './superhero.controller';
import { SuperheroService } from './superhero.service';
import { FileService } from 'src/file/file.service';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';
import { Superhero } from './entities/superhero.entity';

describe('SuperheroController', () => {
  let controller: SuperheroController;
  let service: SuperheroService;

  const mockSuperheroService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    removeImage: jest.fn(),
    removeSuperpower: jest.fn(),
  };

  const mockFileService = {};

  const mockFile = {
    originalname: 'test.png',
    mimetype: 'image/png',
    buffer: Buffer.from('test'),
  } as Express.Multer.File;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SuperheroController],
      providers: [
        { provide: SuperheroService, useValue: mockSuperheroService },
        { provide: FileService, useValue: mockFileService },
      ],
    }).compile();

    controller = module.get<SuperheroController>(SuperheroController);
    service = module.get<SuperheroService>(SuperheroService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call superheroService.create and return success message', async () => {
      const dto: CreateSuperheroDto = {
        nickname: 'Superman',
        realName: 'Clark Kent',
        originDescription: 'Krypton',
        catchPhrase: 'Up, up and away!',
        superpowers: ['Flight', 'Super Strength'],
      };
      const images = [mockFile];

      const result = await controller.create(dto, images);

      expect(service.create).toHaveBeenCalledWith(dto, images);
      expect(result).toEqual({ message: 'Superhero created successfully' });
    });
  });

  describe('findAll', () => {
    it('should return an array of superheroes', async () => {
      const result = [{ id: 1, nickname: 'Batman' }];
      jest.spyOn(service, 'findAll').mockResolvedValue(result as Superhero[]);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single superhero', async () => {
      const result = { id: 1, nickname: 'Batman' };
      jest.spyOn(service, 'findOne').mockResolvedValue(result as Superhero);

      expect(await controller.findOne('1')).toBe(result);
      expect(service.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('update', () => {
    it('should call update method and return success message', async () => {
      const dto: UpdateSuperheroDto = {
        nickname: 'Updated Name',
      };
      const images = [mockFile];

      const result = await controller.update('1', dto, images);

      expect(service.update).toHaveBeenCalledWith(1, dto, images);
      expect(result).toEqual({ message: 'Superhero updated successfully' });
    });
  });

  describe('remove', () => {
    it('should call remove and return success message', async () => {
      const result = await controller.remove('1');

      expect(service.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual({ message: 'Superhero removed successfully' });
    });
  });

  describe('removeImage', () => {
    it('should call removeImage and return success message', async () => {
      const result = await controller.removeImage('10');

      expect(service.removeImage).toHaveBeenCalledWith(10);
      expect(result).toEqual({ message: 'Image removed successfully' });
    });
  });

  describe('removeSuperpower', () => {
    it('should call removeSuperpower and return success message', async () => {
      const result = await controller.removeSuperpower('5');

      expect(service.removeSuperpower).toHaveBeenCalledWith(5);
      expect(result).toEqual({ message: 'Superpower removed successfully' });
    });
  });
});
