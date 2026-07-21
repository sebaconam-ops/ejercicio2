export class Tarea {
    id?: number;
    titulo: string;
    descripcion: string;
    fechaCreacion: Date;
    completada: boolean;
    usuario: string;
    categoria: string;

    constructor(titulo: string,
        descripcion: string,
        fechaCreacion: Date,
        completada: boolean,
        usuario: string,
        categoria: string) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fechaCreacion = fechaCreacion;
        this.completada = completada;
        this.usuario = usuario;
        this.categoria = categoria;
    }
}