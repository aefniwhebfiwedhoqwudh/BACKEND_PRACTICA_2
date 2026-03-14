import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { Reporte } from './entities/reporte.entity';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Post()
  crear(@Body() reporte: Reporte) {
    return this.reportesService.create(reporte);
  }

  @Get()
  listarTodos() {
    return this.reportesService.findAll();
  }

  @Get(':id')
  obtenerUno(@Param('id', ParseIntPipe) id: number) {
    return this.reportesService.findOne(id);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() reporte: Reporte) {
    return this.reportesService.update(id, reporte);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.reportesService.remove(id);
  }
}