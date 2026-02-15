import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdoptionRequest } from './adoption-request.entity.js';
import { CreateAdoptionRequestDto } from './dto/create-adoption-request.dto.js';
import { UpdateAdoptionRequestDto } from './dto/update-adoption-request.dto.js';
import { ChildrenService } from '../children/children.service.js';
import { AdoptersService } from '../adopters/adopters.service.js';

@Injectable()
export class AdoptionRequestsService {
  constructor(
    @InjectRepository(AdoptionRequest)
    private readonly requestRepo: Repository<AdoptionRequest>,
    private readonly childrenService: ChildrenService,
    private readonly adoptersService: AdoptersService,
  ) {}

  findAll(): Promise<AdoptionRequest[]> {
    return this.requestRepo.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id: string): Promise<AdoptionRequest> {
    const request = await this.requestRepo.findOne({ where: { id } });
    if (!request) throw new NotFoundException('Adoption request not found');
    return request;
  }

  async create(dto: CreateAdoptionRequestDto): Promise<AdoptionRequest> {
    const child = await this.childrenService.findOne(dto.child_id);
    const adopter = await this.adoptersService.findOne(dto.adopter_id);

    if (child.status !== 'available') {
      throw new BadRequestException('This child is not available for adoption');
    }

    if (adopter.verification_status !== 'approved') {
      throw new BadRequestException(
        'Adopter must be verified and approved before making a request',
      );
    }

    if (adopter.has_criminal_record) {
      throw new BadRequestException(
        'Adopter with criminal record cannot make adoption requests',
      );
    }

    // Mark child as pending
    await this.childrenService.update(child.id, { status: 'pending' });

    const request = this.requestRepo.create(dto);
    return this.requestRepo.save(request);
  }

  async updateStatus(
    id: string,
    dto: UpdateAdoptionRequestDto,
  ): Promise<AdoptionRequest> {
    const request = await this.findOne(id);

    if (request.status !== 'pending') {
      throw new BadRequestException('This request has already been processed');
    }

    request.status = dto.status;
    const saved = await this.requestRepo.save(request);

    // If approved, mark child as adopted; if rejected, mark as available
    if (dto.status === 'approved') {
      await this.childrenService.update(request.child_id, {
        status: 'adopted',
      });
    } else if (dto.status === 'rejected') {
      await this.childrenService.update(request.child_id, {
        status: 'available',
      });
    }

    return saved;
  }
}
