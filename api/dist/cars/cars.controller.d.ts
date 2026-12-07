import { CarsService } from './cars.service.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    create(createCarDto: CreateCarDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateCarDto: UpdateCarDto, req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    remove(id: string, req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    buy(id: string, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/car.schema.js").Car, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema.js").Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
