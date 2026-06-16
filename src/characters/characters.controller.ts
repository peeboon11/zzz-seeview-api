import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CharactersService } from './characters.service';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';

@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Post()
  create(@Body() createCharacterDto: CreateCharacterDto) {
    return this.charactersService.create(createCharacterDto);
  }

  @Get()
  findAll() {
    return this.charactersService.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.charactersService.findBySlug(slug.toLowerCase());
  }

  @Patch(':slug')
  update(@Param('slug') slug: string, @Body() dto: UpdateCharacterDto) {
    return this.charactersService.updateBySlug(slug.toLowerCase(), dto);
  }
}
