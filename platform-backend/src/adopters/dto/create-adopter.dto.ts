import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsNumber,
  IsPositive,
  IsBoolean,
} from 'class-validator';

export class CreateAdopterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  occupation: string;

  @IsNumber()
  @IsPositive()
  income: number;

  @IsBoolean()
  has_criminal_record: boolean;

  @IsString()
  @IsNotEmpty()
  motivation: string;
}
