import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, default: 'Dexter' })
  name: string;

  @Prop({ required: true, unique: true, default: 'guest@ablespace.io' })
  email: string;

  @Prop({ required: true, default: 'dexter_guest' })
  username: string;

  @Prop({ default: 'Product Designer' })
  title: string;

  @Prop({ default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' })
  avatar: string;

  @Prop({ default: true })
  isGuest: boolean;

  @Prop({ default: 'light' })
  theme: string;

  @Prop({ default: 'blue' })
  colorMode: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
