import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Car {
  @Prop({ required: true })
  name: string;
  
  @Prop({ required: true })
  description: string;

  @Prop({ required: true, unique: true })
  price: number;

  @Prop({ required: true, unique: true })
  km: number;

  @Prop({ required: true, unique: true })
  image: string;

  @Prop({ required: true })
  idUser: string;

  @Prop({ required: true, enum: ['Nuevo', 'km 0', 'Segunda mano'] })
  category: string;

  @Prop({ default: 'En Venta', enum: ['En Venta', 'Comprado'] })
  state: string;
}

export const CarSchema = SchemaFactory.createForClass(Car);