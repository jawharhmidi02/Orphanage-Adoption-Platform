import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsIn,
} from 'class-validator';

export class UpdateChildDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;

  @IsInt()
  @Min(0)
  @Max(17)
  @IsOptional()
  age?: number;

  @IsString()
  @IsIn(['male', 'female'])
  @IsOptional()
  gender?: string;

  @IsString()
  @IsOptional()
  needs?: string;

  @IsString()
  @IsOptional()
  preferences?: string;

  @IsString()
  @IsOptional()
  photo_url?: string;

  @IsString()
  @IsIn(['available', 'adopted', 'pending'])
  @IsOptional()
  status?: string;
}
