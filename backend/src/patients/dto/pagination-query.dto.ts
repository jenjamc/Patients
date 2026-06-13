import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Patient } from '../entities/patient.entity';

export enum SortField {
  FirstName = 'firstName',
  LastName = 'lastName',
  Email = 'email',
  Dob = 'dob',
  CreatedAt = 'createdAt',
}

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC',
}

export class PaginationQueryDto {
  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 10, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @ApiPropertyOptional({
    example: 'John',
    description: 'Search by firstName, lastName or email',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: SortField, default: SortField.CreatedAt })
  @IsOptional()
  @IsEnum(SortField)
  sortBy?: SortField = SortField.CreatedAt;

  @ApiPropertyOptional({ enum: SortOrder, default: SortOrder.Desc })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.Desc;
}

export class PaginatedPatientsResponseDto {
  data: Patient[];
  page: number;
  limit: number;
  total: number;
}
