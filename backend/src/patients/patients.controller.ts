import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseUUIDPipe,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { Role } from '../common/roles.enum';
import { PatientsService } from './patients.service';
import {
  PaginatedPatientsResponseDto,
  PaginationQueryDto,
} from './dto/pagination-query.dto';
import { Patient } from './entities/patient.entity';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { CreatePatientDto } from './dto/create-patient.dto';
import { JwtAuthGuard } from 'src/common/jwt-auth.guard';

@ApiTags('patients')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  // ── GET /patients ─────────────────────────────────────────────────────────
  @Get()
  @Roles(Role.Admin, Role.User)
  @ApiOperation({ summary: 'Get all patients (paginated)' })
  findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedPatientsResponseDto> {
    return this.patientsService.findAll(query);
  }

  // ── GET /patients/:id ──────────────────────────────────────────────────────
  @Get(':id')
  @Roles(Role.Admin, Role.User)
  @ApiOperation({ summary: 'Get a patient by ID' })
  @ApiParam({ name: 'id', description: 'Patient UUID' })
  @ApiResponse({ status: 200, description: 'Patient found', type: Patient })
  @ApiResponse({ status: 404, description: 'Patient not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Patient> {
    return this.patientsService.findOne(id);
  }

  // ── POST /patients ─────────────────────────────────────────────────────────
  @Post()
  @Roles(Role.Admin)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new patient (Admin only)' })
  @ApiResponse({ status: 201, description: 'Patient created', type: Patient })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 403, description: 'Forbidden – Admin only' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  create(@Body() dto: CreatePatientDto): Promise<Patient> {
    return this.patientsService.create(dto);
  }

  // ── PUT /patients/:id ──────────────────────────────────────────────────────
  @Put(':id')
  @Roles(Role.Admin)
  @ApiOperation({ summary: 'Update a patient (Admin only)' })
  @ApiParam({ name: 'id', description: 'Patient UUID' })
  @ApiResponse({ status: 200, description: 'Patient updated', type: Patient })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 403, description: 'Forbidden – Admin only' })
  @ApiResponse({ status: 404, description: 'Patient not found' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePatientDto,
  ): Promise<Patient> {
    return this.patientsService.update(id, dto);
  }

  // ── DELETE /patients/:id ───────────────────────────────────────────────────
  @Delete(':id')
  @Roles(Role.Admin)
  @ApiOperation({ summary: 'Delete a patient (Admin only)' })
  @ApiParam({ name: 'id', description: 'Patient UUID' })
  @ApiResponse({
    status: 200,
    description: 'Patient deleted',
    schema: { example: { ok: true } },
  })
  @ApiResponse({ status: 403, description: 'Forbidden – Admin only' })
  @ApiResponse({ status: 404, description: 'Patient not found' })
  remove(@Param('id', ParseUUIDPipe) id: string): Promise<{ ok: boolean }> {
    return this.patientsService.remove(id);
  }
}
