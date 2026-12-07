var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Car } from './schemas/car.schema.js';
let CarsService = class CarsService {
    carModel;
    constructor(carModel) {
        this.carModel = carModel;
    }
    create(dto, userId) {
        return this.carModel.create({ ...dto, idUser: userId });
    }
    findAll() {
        return this.carModel.find().exec();
    }
    async findOne(id) {
        if (!isValidObjectId(id)) {
            throw new NotFoundException('Coche no encontrado');
        }
        const coche = await this.carModel.findById(id).exec();
        if (!coche) {
            throw new NotFoundException('Coche no encontrado');
        }
        return coche;
    }
    async update(id, dto, userId) {
        await this.findPropio(id, userId);
        return this.carModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    }
    async remove(id, userId) {
        await this.findPropio(id, userId);
        return this.carModel.findByIdAndDelete(id).exec();
    }
    async buy(id, userId) {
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
    async findPropio(id, userId) {
        const coche = await this.findOne(id);
        if (coche.idUser !== userId) {
            throw new ForbiddenException('No puedes modificar un coche que no es tuyo');
        }
        return coche;
    }
};
CarsService = __decorate([
    Injectable(),
    __param(0, InjectModel(Car.name)),
    __metadata("design:paramtypes", [Model])
], CarsService);
export { CarsService };
//# sourceMappingURL=cars.service.js.map