
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/login.dto.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
    constructor( private usersService: UsersService, private jwtService: JwtService) {}

    async login(dto: LoginUserDto){
            const user = await this.usersService.findByEmail(dto.email)
            
            if(!user){ throw new UnauthorizedException("Contraseña o Correo incorrectos"); }
            
            const coincide = await bcrypt.compare(dto.password, user.password);
            
            if(!coincide){ throw new UnauthorizedException("Contraseña o Correo incorrectos"); }
            
            const payload = { sub: user._id.toString(), email: user.email };
            
            return {
                access_token: await this.jwtService.signAsync(payload),
                user: user.username,
            }
        }
}
