import { Injectable } from '@nestjs/common';
import path from 'path';
import fs from 'fs';

@Injectable()
export class FileService {
  upload(files: Express.Multer.File[]) {
    const uploadDir = path.join(__dirname, '..', '..', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const filePaths = files.map((file) => {
      const filePath = path.join(uploadDir, file.originalname);
      fs.writeFileSync(filePath, file.buffer);
      return '/public/' + file.originalname;
    });
    return filePaths;
  }

  delete(filePath: string) {
    fs.unlinkSync(filePath);
  }
}
