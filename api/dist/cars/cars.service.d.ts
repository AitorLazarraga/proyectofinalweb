import { Model } from 'mongoose';
import { Car } from './schemas/car.schema.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';
export declare class CarsService {
    private carModel;
    constructor(carModel: Model<Car>);
    create(dto: CreateCarDto, userId: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateCarDto, userId: string): Promise<(import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    remove(id: string, userId: string): Promise<(import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    buy(id: string, userId: string): Promise<import("mongoose").Document<unknown, {}, Car, {}, import("mongoose").DefaultSchemaOptions> & Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    private findPropio;
}
