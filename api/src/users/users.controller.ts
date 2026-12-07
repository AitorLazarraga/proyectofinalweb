import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service.js';
import { CreateUserDto } from '../auth/dto/create-user.dto.js';
import { JwtGuard } from '../auth/jwt.guard.js';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() dto: CreateUserDto) {
    return this.usersService.register(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  @Get('locations')
  getMap(){
    return this.usersService.getMap();
  }
}