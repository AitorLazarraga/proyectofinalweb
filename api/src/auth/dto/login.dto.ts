import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsLatitude, IsLongitude, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({ description: 'Email del usuario. No puede haber dos usuarios con el mismo email', example: 'aitor@ubu.es' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Contraseña', example: '12345678' })
  @IsString()
  @IsNotEmpty()
  password: string;
}