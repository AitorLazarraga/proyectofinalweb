var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
let Car = class Car {
    name;
    description;
    price;
    km;
    image;
    idUser;
    category;
    state;
};
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], Car.prototype, "name", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], Car.prototype, "description", void 0);
__decorate([
    Prop({ required: true, unique: true }),
    __metadata("design:type", Number)
], Car.prototype, "price", void 0);
__decorate([
    Prop({ required: true, unique: true }),
    __metadata("design:type", Number)
], Car.prototype, "km", void 0);
__decorate([
    Prop({ required: true, unique: true }),
    __metadata("design:type", String)
], Car.prototype, "image", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], Car.prototype, "idUser", void 0);
__decorate([
    Prop({ required: true, enum: ['Nuevo', 'km 0', 'Segunda mano'] }),
    __metadata("design:type", String)
], Car.prototype, "category", void 0);
__decorate([
    Prop({ default: 'En Venta', enum: ['En Venta', 'Comprado'] }),
    __metadata("design:type", String)
], Car.prototype, "state", void 0);
Car = __decorate([
    Schema({ timestamps: true })
], Car);
export { Car };
export const CarSchema = SchemaFactory.createForClass(Car);
//# sourceMappingURL=car.schema.js.map