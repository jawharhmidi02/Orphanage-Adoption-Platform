import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Adopter } from './adopter.entity.js';
import { CreateAdopterDto } from './dto/create-adopter.dto.js';
import { VerifyAdopterDto } from './dto/verify-adopter.dto.js';

@Injectable()
export class AdoptersService {
  constructor(
    @InjectRepository(Adopter)
    private readonly adopterRepo: Repository<Adopter>,
  ) {}

  findAll(): Promise<Adopter[]> {
    return this.adopterRepo.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id: string): Promise<Adopter> {
    const adopter = await this.adopterRepo.findOne({ where: { id } });
    if (!adopter) throw new NotFoundException('Adopter not found');
    return adopter;
  }

  async register(dto: CreateAdopterDto): Promise<Adopter> {
    const existing = await this.adopterRepo.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new BadRequestException('Email already registered');
    }

    const adopter = this.adopterRepo.create(dto);

    // Safety: auto-reject anyone with criminal record
    if (dto.has_criminal_record) {
      adopter.verification_status = 'rejected';
      adopter.rejection_reason =
        'Application automatically rejected: criminal record detected. For the safety of children, applicants with criminal records cannot proceed.';
    }

    return this.adopterRepo.save(adopter);
  }

  async verify(id: string, dto: VerifyAdopterDto): Promise<Adopter> {
    const adopter = await this.findOne(id);

    // Prevent approving someone with a criminal record
    if (dto.verification_status === 'approved' && adopter.has_criminal_record) {
      throw new BadRequestException(
        'Cannot approve an adopter with a criminal record',
      );
    }

    adopter.verification_status = dto.verification_status;
    adopter.rejection_reason = dto.rejection_reason || '';
    return this.adopterRepo.save(adopter);
  }
}
