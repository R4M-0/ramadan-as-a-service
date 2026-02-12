import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ImagesService {

  private readonly imagesPath = path.join(process.cwd(), 'images');

  async getRandomImagePath(): Promise<string> {
    const files = await fs.promises.readdir(this.imagesPath);

    const imageFiles = files.filter(file =>
      /\.(jpg|jpeg|png|gif|webp)$/i.test(file)
    );

    if (!imageFiles.length) {
      throw new Error('No images found');
    }

    const randomFile =
      imageFiles[Math.floor(Math.random() * imageFiles.length)];

    return path.join(this.imagesPath, randomFile);
  }
}
