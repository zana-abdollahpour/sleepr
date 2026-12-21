import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { AbstractDocument } from '@app/common/database';

export enum Role {
  Admin = 'admin',
  User = 'user',
  Guest = 'guest',
}

export const ROLES = Object.values(Role);

@Schema({ versionKey: false })
export class UserDocument extends AbstractDocument {
  @Prop()
  email: string;

  @Prop()
  password: string;

  @Prop({ type: [String], enum: ROLES, default: [] })
  roles?: Role[];
}

export const UserSchema = SchemaFactory.createForClass(UserDocument);
