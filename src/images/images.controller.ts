import { Controller, Get, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { ImagesService } from './images.service';

@Controller('random-image')
export class ImagesController {
  constructor(private readonly imagesService: ImagesService) {}

  @Get()
  async getRandomImage(@Res() res: Response) {
    try {
      const imagePath = await this.imagesService.getRandomImagePath();
      return res.sendFile(imagePath);
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: 'No images available',
      });
    }
  }
}
