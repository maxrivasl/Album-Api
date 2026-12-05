import { Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, HttpStatus, Param, ParseFloatPipe, ParseIntPipe, Post, Patch, Query } from '@nestjs/common';
import { FotosService } from './fotos.service.js';
import type { Foto } from './entities/foto.entity.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { Public, Roles, UsuarioActual } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('fotos')
@Controller('fotos') // ruta base: /fotos
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  @Public()
  @Get()
  findAll(@Query() filtro: QueryFotosDto) {
    return this.fotosService.findAll(filtro);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.findOne(id);
  }

  @ApiBearerAuth()
  @Post() // 201 Created por defecto         // requiere sesión
  create(@Body() dto: CreateFotoDto, @UsuarioActual() usuario: { sub: number }) {
    return this.fotosService.create(dto, usuario.sub);
  }

  @ApiBearerAuth()
  @Patch(':id')                              // requiere sesión
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFotoDto, @UsuarioActual() usuario: { sub: number; rol: Rol }) {
    return this.fotosService.update(id, dto, usuario);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN) // solo administradores
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204: éxito sin cuerpo
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}