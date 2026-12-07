import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsNumber, IsString, IsUrl, Min } from 'class-validator';

export class UpdateCarDto {
  @ApiProperty({ description: 'Nombre Coche', example: 'Coche' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Tipo de vehiculo', example: 'Nuevo/km 0/Segunda mano' })
  @IsString()
  @IsIn(['Nuevo', 'km 0', 'Segunda mano'])
  @IsNotEmpty()
  category: string;

  @ApiProperty({ description: 'Descripcion del coche', example: 'Rapido' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'URL de imagen', example: ' ' })
  @IsUrl()
  @IsNotEmpty()
  image: string;

  @ApiProperty({ description: 'Precio del coche', example: 25000 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ description: 'Kms del coche', example: 1000 })
  @IsNumber()
  @Min(0)
  km: number;
}