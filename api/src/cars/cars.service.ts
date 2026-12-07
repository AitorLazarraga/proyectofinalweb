import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Car } from './schemas/car.schema.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';

@Injectable()
export class CarsService {
  constructor(@InjectModel(Car.name) private carModel: Model<Car>) {}

  create(dto: CreateCarDto, userId: string) {
    return this.carModel.create({ ...dto, idUser: userId });
  }

  findAll() {
    return this.carModel.find().exec();
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) {
      throw new NotFoundException('Coche no encontrado');
    }
    const coche = await this.carModel.findById(id).exec();
    if (!coche) {
      throw new NotFoundException('Coche no encontrado');
    }
    return coche;
  }

  async update(id: string, dto: UpdateCarDto, userId: string) {
    await this.findPropio(id, userId);
    return this.carModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }

  async remove(id: string, userId: string) {
    await this.findPropio(id, userId);
    return this.carModel.findByIdAndDelete(id).exec();
  }

  async buy(id: string, userId: string) {
    const coche = await this.findOne(id);

    if (coche.state === 'Comprado') {
      throw new ConflictException('Este coche ya ha sido comprado');
    }
    if (coche.idUser === userId) {
      throw new ForbiddenException('No puedes comprar tu propio coche');
    }

    coche.state = 'Comprado';
    return coche.save();
  }

  // Control de propiedad: busca el coche y comprueba que pertenece al usuario
  private async findPropio(id: string, userId: string) {
    const coche = await this.findOne(id);
    if (coche.idUser !== userId) {
      throw new ForbiddenException('No puedes modificar un coche que no es tuyo');
    }
    return coche;
  }
}