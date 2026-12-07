import {
  IsString,
  IsOptional,
  IsInt,
  IsObject,
  MaxLength,
  Min,
  Max,
} from 'class-validator';

export class CreateDiscoveryResponseDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  propertyType?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  role?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  contact?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100000)
  roomCount?: number;

  @IsObject()
  answers: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  userAgent?: string;
}
