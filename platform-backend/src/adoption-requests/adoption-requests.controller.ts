import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { AdoptionRequestsService } from './adoption-requests.service.js';
import { CreateAdoptionRequestDto } from './dto/create-adoption-request.dto.js';
import { UpdateAdoptionRequestDto } from './dto/update-adoption-request.dto.js';

@Controller('adoption-requests')
export class AdoptionRequestsController {
  constructor(private readonly requestsService: AdoptionRequestsService) {}

  @Get()
  findAll() {
    return this.requestsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.requestsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateAdoptionRequestDto) {
    return this.requestsService.create(dto);
  }

  @Patch(':id')
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAdoptionRequestDto,
  ) {
    return this.requestsService.updateStatus(id, dto);
  }
}
