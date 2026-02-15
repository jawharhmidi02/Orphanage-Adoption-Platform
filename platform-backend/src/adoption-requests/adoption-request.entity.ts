import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Child } from '../children/child.entity.js';
import { Adopter } from '../adopters/adopter.entity.js';

@Entity('adoption_requests')
export class AdoptionRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Child, { eager: true })
  @JoinColumn({ name: 'child_id' })
  child: Child;

  @Column()
  child_id: string;

  @ManyToOne(() => Adopter, { eager: true })
  @JoinColumn({ name: 'adopter_id' })
  adopter: Adopter;

  @Column()
  adopter_id: string;

  @Column({ default: 'pending' })
  status: string;

  @Column({ type: 'text', default: '' })
  notes: string;

  @CreateDateColumn()
  created_at: Date;
}
