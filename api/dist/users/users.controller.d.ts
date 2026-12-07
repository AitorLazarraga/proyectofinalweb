import { UsersService } from './users.service.js';
import { CreateUserDto } from '../auth/dto/create-user.dto.js';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(dto: CreateUserDto): Promise<{
        username: string;
        email: string;
        latitude: number;
        longitude: number;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
    getMap(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/user.schema.js").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
