import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('adopters')
export class Adopter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  address: string;

  @Column()
  occupation: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  income: number;

  @Column({ default: false })
  has_criminal_record: boolean;

  @Column({ type: 'text' })
  motivation: string;

  @Column({ default: 'pending' })
  verification_status: string;

  @Column({ default: '' })
  rejection_reason: string;

  @CreateDateColumn()
  created_at: Date;
}
