import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Superhero } from './superhero.entity';

@Entity()
export class SuperheroImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'image_url' })
  imageUrl: string;

  @ManyToOne(() => Superhero, (superhero) => superhero.images, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'superhero_id' })
  superhero: Superhero;
}
