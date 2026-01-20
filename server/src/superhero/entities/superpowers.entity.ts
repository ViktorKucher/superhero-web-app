import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Superhero } from './superhero.entity';

@Entity()
export class Superpower {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'power_name' })
  powerName: string;

  @ManyToOne(() => Superhero, (superhero) => superhero.superpowers, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'superhero_id' })
  superhero: Superhero;
}
