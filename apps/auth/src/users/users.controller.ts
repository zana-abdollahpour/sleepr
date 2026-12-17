import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';

import { CurrentUser } from '../decorators/current-user.decorator';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { UserDocument } from '../models/user.schema';
import { UsersService } from './users.service';
import {
  CreateUserDtoSchema,
  type CreateUserDto,
} from './dtos/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getUser(@CurrentUser() user: UserDocument) {
    return user;
  }

  @Post()
  async createUser(
    @Body({ schema: CreateUserDtoSchema }) createUserDto: CreateUserDto,
  ) {
    return this.usersService.create(createUserDto);
  }
}
