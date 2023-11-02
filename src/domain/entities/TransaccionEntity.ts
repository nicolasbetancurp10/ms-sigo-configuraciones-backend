import { ITransaccion } from '@domain/interfaces';

export class TransaccionEntity {
    readonly equipo: string | null | undefined;
    readonly terminal: number | null;
    readonly equipo_fijo: boolean | null;
    readonly tabla_equipos: boolean | null;
    readonly tabla_gtequipos: boolean | null;
    readonly coleccion_widgetdroop: boolean | null;
    readonly payload: string | null;
    readonly response: string | null;
    readonly tiempo_respuesta: number | null;
    readonly usuario: string | null;
    readonly origen_app: string | null;
    readonly accion: string | null;

    constructor(data: ITransaccion) {
        this.equipo = data.equipo;
        this.terminal = data.terminal;
        this.equipo_fijo = data.equipo_fijo;
        this.tabla_equipos = data.tabla_equipos;
        this.tabla_gtequipos = data.tabla_gtequipos;
        this.coleccion_widgetdroop = data.coleccion_widgetdroop;
        this.payload = data.payload;
        this.response = data.response;
        this.tiempo_respuesta = null;
        this.usuario = data.usuario;
        this.origen_app = data.origen_app;
        this.accion = data.accion;
    }

    static create(data: ITransaccion): TransaccionEntity {
        return new TransaccionEntity(data);
    }
}
