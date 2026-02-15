import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { AdoptersService } from './adopters.service.js';
import { CreateAdopterDto } from './dto/create-adopter.dto.js';
import { VerifyAdopterDto } from './dto/verify-adopter.dto.js';

@Controller('adopters')
export class AdoptersController {
  constructor(private readonly adoptersService: AdoptersService) {}

  @Get()
  findAll() {
    return this.adoptersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.adoptersService.findOne(id);
  }

  @Post()
  register(@Body() dto: CreateAdopterDto) {
    return this.adoptersService.register(dto);
  }

  @Patch(':id/verify')
  verify(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: VerifyAdopterDto,
  ) {
    return this.adoptersService.verify(id, dto);
  }
}
