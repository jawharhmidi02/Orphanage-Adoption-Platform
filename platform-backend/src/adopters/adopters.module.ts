import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Adopter } from './adopter.entity.js';
import { AdoptersService } from './adopters.service.js';
import { AdoptersController } from './adopters.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Adopter])],
  controllers: [AdoptersController],
  providers: [AdoptersService],
  exports: [AdoptersService],
})
export class AdoptersModule {}
