import { Module } from '@nestjs/common';
import { SuperheroService } from './superhero.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Superhero } from './entities/superhero.entity';
import { SuperheroImage } from './entities/superhero_images.entity';
import { Superpower } from './entities/superpowers.entity';
import { SuperheroController } from './superhero.controller';
import { FileService } from 'src/file/file.service';

@Module({
  imports: [TypeOrmModule.forFeature([Superhero, SuperheroImage, Superpower])],
  controllers: [SuperheroController],
  providers: [SuperheroService, FileService],
})
export class SuperheroModule {}
