import { Injectable } from '@nestjs/common';
import { Tarea } from './tarea';

@Injectable()
export class AppService {

  tareas: Tarea[] = [
    {
      id: 1,
      titulo: "Estudiar",
      descripcion: "Estudiar Programación y NestJS",
      fechaCreacion: new Date(2026, 7, 10),
      completada: true,
      usuario: "Sebastian",
      categoria: "estudio",
    },
    {
      id: 2,
      titulo: "Lavar Loza",
      descripcion: "Lavar la loza del almuerzo",
      fechaCreacion: new Date(2026, 7, 15),
      completada: true,
      usuario: "Sebastian",
      categoria: "aseo",
    },
    {
      id: 3,
      titulo: "Comprar Mercaderia",
      descripcion: "Hacer la compra semanal",
      fechaCreacion: new Date(2026, 7, 17),
      completada: true,
      usuario: "Sebastian",
      categoria: "compras",
    },
    {
      id: 4,
      titulo: "Lavar la Ropa",
      descripcion: "Lavar pantalones y camisas",
      fechaCreacion: new Date(2026, 7, 18),
      completada: true,
      usuario: "Sebastian",
      categoria: "aseo",
    },
    {
      id: 5,
      titulo: "Enviar Reportes",
      descripcion: "Enviar reportes del Trabajo",
      fechaCreacion: new Date(2026, 7, 22),
      completada: false,
      usuario: "Sebastian",
      categoria: "trabajo",
    },
  ]

  getCategorias(): string[] {
    let categorias: string[] = [];

    for (let tarea of this.tareas) {
      if (!categorias.includes(tarea.categoria)) { categorias.push(tarea.categoria) }
    }
    return categorias;
  }

  getTareasCompletadas(): Tarea[] {
    let tareasCompletadas: Tarea[] = []
    tareasCompletadas = this.tareas.filter((tarea) => tarea.completada == true);

    return tareasCompletadas;
  }

  getTareasIncompletas(): Tarea[] {
    let tareasIncompletas: Tarea[] = []
    tareasIncompletas = this.tareas.filter((tarea) => tarea.completada == false);

    return tareasIncompletas;
  }

  getCategoriaTrabajo(): Tarea[] {
    return this.tareas.filter((tarea) => tarea.categoria == "trabajo");
  }


  getHello(): string {
    return 'Hello World!';
  }
}
