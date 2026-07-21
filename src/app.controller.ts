import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Tarea } from './tarea';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("categorias")
  getCategorias(): string[] {
    return this.appService.getCategorias();
  }

  @Get("completadas")
  getTareasCompletadas(): Tarea[] {
    return this.appService.getTareasCompletadas();
  }

  @Get("incompletas")
  getTareasInompletas(): Tarea[] {
    return this.appService.getTareasIncompletas();
  }

  @Get("trabajo")
  getCategoriaTrabajo(): Tarea[] {
    return this.appService.getCategoriaTrabajo();
  }
}
