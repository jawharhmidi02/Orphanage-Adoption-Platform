import { IsString, IsIn } from 'class-validator';

export class UpdateAdoptionRequestDto {
  @IsString()
  @IsIn(['approved', 'rejected'])
  status: string;
}
