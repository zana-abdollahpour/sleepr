import {
  Injectable,
  UnauthorizedException,
  UnprocessableEntityException,
} from '@nestjs/common';
import bcryptjs from 'bcryptjs';

import { CreateUserDto } from './dtos/create-user.dto';
import { GetUserDto } from './dtos/get-user.dto';
import { UsersRepository } from '../users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  private async validateUniqueEmail(email: string) {
    try {
      await this.usersRepository.findOne({ email });
    } catch (err) {
      return true;
    }

    throw new UnprocessableEntityException('This email already exists');
  }

  async create(createUserDto: CreateUserDto) {
    await this.validateUniqueEmail(createUserDto.email);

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

  async getUser({ _id }: GetUserDto) {
    return await this.usersRepository.findOne({ _id });
  }
}
