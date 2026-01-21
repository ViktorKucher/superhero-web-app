import { Test, TestingModule } from '@nestjs/testing';
import { FileService } from './file.service';
import * as fs from 'fs';
import * as path from 'path';

jest.mock('fs');

describe('FileService', () => {
  let service: FileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FileService],
    }).compile();

    service = module.get<FileService>(FileService);
    jest.clearAllMocks();
  });

  describe('upload', () => {
    it('should create directory if it does not exist and return file paths', () => {
      const mockFiles = [
        {
          originalname: 'hero.jpg',
          buffer: Buffer.from('test-image'),
        },
      ] as Express.Multer.File[];

      (fs.existsSync as jest.Mock).mockReturnValue(false);

      const result = service.upload(mockFiles);
      expect(fs.mkdirSync).toHaveBeenCalled();
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        expect.stringContaining('hero.jpg'),
        mockFiles[0].buffer,
      );
      expect(result).toEqual(['/public/hero.jpg']);
    });
  });

  describe('delete', () => {
    it('should delete file if it exists', () => {
      const filePath = '/public/old-hero.jpg';

      (fs.existsSync as jest.Mock).mockReturnValue(true);

      service.delete(filePath);

      expect(fs.unlinkSync).toHaveBeenCalledWith(
        expect.stringContaining(path.join('uploads', 'old-hero.jpg')),
      );
    });

    it('should not try to delete file if it does not exist', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false);

      service.delete('/public/non-existent.jpg');

      expect(fs.unlinkSync).not.toHaveBeenCalled();
    });
  });
});
