import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcryptjs from 'bcryptjs';

import { CreateUserDto } from './dto/create-user.dto';
import { UsersRepository } from '../users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(createUserDto: CreateUserDto) {
    const salt = await bcryptjs.genSalt();
    const hashedPassword = await bcryptjs.hash(createUserDto.password, salt);

    return this.usersRepository.create({
      email: createUserDto.email,
      password: hashedPassword,
    });
  }

  async verifyUser(email: string, password: string) {
    const user = await this.usersRepository.findOne({ email });

    if (!user) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    const isEqual = await bcryptjs.compare(password, user.password);

    if (!isEqual) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    return user;
  }
}
