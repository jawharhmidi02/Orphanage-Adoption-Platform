import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdoptionRequest } from './adoption-request.entity.js';
import { AdoptionRequestsService } from './adoption-requests.service.js';
import { AdoptionRequestsController } from './adoption-requests.controller.js';
import { ChildrenModule } from '../children/children.module.js';
import { AdoptersModule } from '../adopters/adopters.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([AdoptionRequest]),
    ChildrenModule,
    AdoptersModule,
  ],
  controllers: [AdoptionRequestsController],
  providers: [AdoptionRequestsService],
})
export class AdoptionRequestsModule {}
