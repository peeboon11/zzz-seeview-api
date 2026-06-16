import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

export type CharacterDocument = HydratedDocument<Character>;

@Schema({
  timestamps: true,
})
export class Character {
  @Prop({ type: String, required: true, unique: true })
  slug!: string;

  @Prop({ type: String, required: true })
  name!: string;

  @Prop({ type: String })
  fullName?: string;

  @Prop({ type: String })
  image?: string;

  @Prop({ type: String })
  rank?: string;

  @Prop({ type: String })
  rankIcon?: string;

  @Prop({ type: String })
  element?: string;

  @Prop({ type: String })
  elementIcon?: string;

  @Prop({ type: String })
  role?: string;

  @Prop({ type: String })
  roleIcon?: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  stats?: Record<string, unknown>;
}

export const CharacterSchema = SchemaFactory.createForClass(Character);
