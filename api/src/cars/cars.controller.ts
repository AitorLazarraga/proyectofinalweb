import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, Req } from '@nestjs/common';
import { CarsService } from './cars.service.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '../auth/jwt.guard.js';


@ApiTags('Cars')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  create(@Body() createCarDto: CreateCarDto, @Req() req: any) {
  return this.carsService.create(createCarDto, req.user.sub);
}

  @Get()
  findAll() {
    return this.carsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.carsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCarDto: UpdateCarDto, @Req() req: any) {
    return this.carsService.update(id, updateCarDto, req.user.sub);
}

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.carsService.remove(id, req.user.sub);
  }

  @Post('buy/:id')
  buy(@Param('id') id: string, @Req() req: any) {
    return this.carsService.buy(id, req.user.sub);
  }
}
