import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Child } from './child.entity.js';
import { CreateChildDto } from './dto/create-child.dto.js';
import { UpdateChildDto } from './dto/update-child.dto.js';

@Injectable()
export class ChildrenService {
  constructor(
    @InjectRepository(Child)
    private readonly childRepo: Repository<Child>,
  ) {}

  findAll(): Promise<Child[]> {
    return this.childRepo.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id: string): Promise<Child> {
    const child = await this.childRepo.findOne({ where: { id } });
    if (!child) throw new NotFoundException('Child not found');
    return child;
  }

  create(dto: CreateChildDto): Promise<Child> {
    const child = this.childRepo.create(dto);
    return this.childRepo.save(child);
  }

  async update(id: string, dto: UpdateChildDto): Promise<Child> {
    const child = await this.findOne(id);
    Object.assign(child, dto);
    return this.childRepo.save(child);
  }

  async remove(id: string): Promise<void> {
    const child = await this.findOne(id);
    await this.childRepo.remove(child);
  }
}
