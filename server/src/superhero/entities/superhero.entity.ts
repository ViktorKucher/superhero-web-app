import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Superpower } from './superpowers.entity';
import { SuperheroImage } from './superhero_images.entity';

@Entity()
export class Superhero {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nickname: string;

  @Column({ name: 'real_name' })
  realName: string;

  @Column({ name: 'origin_description' })
  originDescription: string;

  @Column({ name: 'catch_phrase' })
  catchPhrase: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => Superpower, (superpower) => superpower.superhero, {
    cascade: true,
  })
  superpowers: Superpower[];

  @OneToMany(() => SuperheroImage, (image) => image.superhero, {
    cascade: true,
  })
  images: SuperheroImage[];
}
