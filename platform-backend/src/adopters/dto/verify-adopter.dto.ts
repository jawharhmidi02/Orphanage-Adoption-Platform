import { IsString, IsNotEmpty, IsIn, IsOptional } from 'class-validator';

export class VerifyAdopterDto {
  @IsString()
  @IsIn(['approved', 'rejected'])
  verification_status: string;

  @IsString()
  @IsOptional()
  rejection_reason?: string;
}
