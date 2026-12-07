import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsLatitude, IsLongitude, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre y apellidos del usuario', example: 'Aitor Lazárraga' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ description: 'Email del usuario. No puede haber dos usuarios con el mismo email', example: 'aitor@ubu.es' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Contraseña', example: '12345678' })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({ description: 'Latitud', example: 42.34 })
  @IsNumber()
  @IsLatitude()
  latitude: number;

  @ApiProperty({ description: 'Longitud', example: -3.70 })
  @IsNumber()
  @IsLongitude()
  longitude: number;
}