import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '@app/common/auth';
import { CurrentUser } from '@app/common/decorators';
import { AllowedRoles } from '@app/common/decorators';
import { Role } from '@app/common/models';
import type { UserDto } from '@app/common/dtos';

import { ReservationsService } from './reservations.service';
import {
  UpdateReservationSchema,
  type UpdateReservationDto,
} from './dto/update-reservation.dto';
import {
  CreateReservationSchema,
  type CreateReservationDto,
} from './dto/create-reservation.dto';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body({ schema: CreateReservationSchema })
    createReservationDto: CreateReservationDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.reservationsService.create(createReservationDto, user);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll() {
    return await this.reservationsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return await this.reservationsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body({ schema: UpdateReservationSchema })
    updateReservationDto: UpdateReservationDto,
  ) {
    return await this.reservationsService.update(id, updateReservationDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @AllowedRoles(Role.Admin)
  async remove(@Param('id') id: string) {
    return await this.reservationsService.remove(id);
  }
}
