import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument, Types } from 'mongoose'
import { UserRoleEnum } from '../user-role.enum'

export type UserDocument = HydratedDocument<User>

@Schema({ versionKey: false, timestamps: true })
export class User {
  @Prop({ required: true, lowercase: true })
  email: string

  @Prop({ required: true })
  firstname: string

  @Prop({ required: true })
  password: string

  @Prop({ type: String, default: null })
  recoveryToken: string | null

  @Prop({ type: Date, default: null })
  recoveryTokenExpires: Date | null

  @Prop({ enum: UserRoleEnum, default: UserRoleEnum.USER })
  role: UserRoleEnum

  @Prop({ type: Date, default: null })
  deletedAt: Date | null
}

export const UserSchema = SchemaFactory.createForClass(User)
