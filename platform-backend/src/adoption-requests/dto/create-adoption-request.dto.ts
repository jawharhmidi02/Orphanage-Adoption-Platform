import { IsString, IsUUID, IsOptional } from 'class-validator';

export class CreateAdoptionRequestDto {
  @IsUUID()
  child_id: string;

  @IsUUID()
  adopter_id: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
