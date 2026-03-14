import { Injectable, NotFoundException } from '@nestjs/common';
import { Reporte } from './entities/reporte.entity';

@Injectable()
export class ReportesService {
  
  private coleccion_informes: Reporte[] = [];

  create(nuevo: Reporte) {
    this.coleccion_informes.push(nuevo);
    return nuevo;
  }

  findAll() {
    return this.coleccion_informes;
  }

  findOne(id: number) {
    const hallado = this.coleccion_informes.find(r => r.id === id);
    if (!hallado) throw new NotFoundException(`ID ${id} no existe`);
    return hallado;
  }

  update(id: number, datos: Reporte) {
    const index = this.coleccion_informes.findIndex(r => r.id === id);
    if (index === -1) throw new NotFoundException('No encontrado');
    this.coleccion_informes[index] = { ...this.coleccion_informes[index], ...datos };
    return this.coleccion_informes[index];
  }

  remove(id: number) {
    const index = this.coleccion_informes.findIndex(r => r.id === id);
    if (index === -1) throw new NotFoundException('No encontrado');
    this.coleccion_informes.splice(index, 1);
    return { borrado: true };
  }
}