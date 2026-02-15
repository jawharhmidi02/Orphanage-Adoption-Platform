import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsIn,
} from 'class-validator';

export class CreateChildDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(0)
  @Max(17)
  age: number;

  @IsString()
  @IsIn(['male', 'female'])
  gender: string;

  @IsString()
  @IsOptional()
  needs?: string;

  @IsString()
  @IsOptional()
  preferences?: string;

  @IsString()
  @IsOptional()
  photo_url?: string;
}
