import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema.js';
import { CreateUserDto } from '../auth/dto/create-user.dto.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async register(dto: CreateUserDto) {
        const hash = await bcrypt.hash(dto.password, 10);
        try {
        const usuario = await this.userModel.create({ ...dto, password: hash });
        const { password, ...usuarioSinPassword } = usuario.toObject();
        return usuarioSinPassword;

        } catch (error: any) {
            if (error.code === 11000) {
                throw new ConflictException('El email ya está registrado');
                }
            throw error;
        }
}

    findByEmail(email: string){
        return this.userModel.findOne({ email }).exec();
    }

    getMap(){
        return this.userModel.find().select('username latitude longitude').exec()
    }
}
