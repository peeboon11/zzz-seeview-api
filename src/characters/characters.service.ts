import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Character, CharacterDocument } from './schemas/character.schema';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';

@Injectable()
export class CharactersService {
  constructor(
    @InjectModel(Character.name)
    private readonly characterModel: Model<CharacterDocument>,
  ) {}

  async create(createCharacterDto: CreateCharacterDto) {
    const character = new this.characterModel(createCharacterDto);
    return character.save();
  }

  async findAll(): Promise<CharacterDocument[]> {
    return this.characterModel.find().exec();
  }

  async findBySlug(slug: string): Promise<CharacterDocument | null> {
    return this.characterModel.findOne({ slug }).exec();
  }

  async updateBySlug(slug: string, dto: UpdateCharacterDto) {
    return this.characterModel
      .findOneAndUpdate({ slug }, dto, { new: true })
      .exec();
  }
}
