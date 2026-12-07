var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsNumber, IsString, IsUrl, Min } from 'class-validator';
export class CreateCarDto {
    name;
    category;
    description;
    image;
    price;
    km;
}
__decorate([
    ApiProperty({ description: 'Nombre Coche', example: 'Coche' }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateCarDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ description: 'Tipo de vehiculo', example: 'Nuevo/km 0/Segunda mano' }),
    IsString(),
    IsIn(['Nuevo', 'km 0', 'Segunda mano']),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateCarDto.prototype, "category", void 0);
__decorate([
    ApiProperty({ description: 'Descripcion del coche', example: 'Rapido' }),
    IsString(),
    __metadata("design:type", String)
], CreateCarDto.prototype, "description", void 0);
__decorate([
    ApiProperty({ description: 'URL de imagen', example: ' ' }),
    IsUrl(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateCarDto.prototype, "image", void 0);
__decorate([
    ApiProperty({ description: 'Precio del coche', example: 25000 }),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "price", void 0);
__decorate([
    ApiProperty({ description: 'Kms del coche', example: 1000 }),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateCarDto.prototype, "km", void 0);
//# sourceMappingURL=create-car.dto.js.map