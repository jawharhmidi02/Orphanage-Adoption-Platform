import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('children')
export class Child {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  age: number;

  @Column()
  gender: string;

  @Column({ type: 'text', default: '' })
  needs: string;

  @Column({ type: 'text', default: '' })
  preferences: string;

  @Column({ default: 'available' })
  status: string;

  @Column({ default: '' })
  photo_url: string;

  @CreateDateColumn()
  created_at: Date;
}
