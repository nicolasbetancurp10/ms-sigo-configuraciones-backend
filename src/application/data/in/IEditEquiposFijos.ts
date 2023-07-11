import { HorarioDetallado } from './iEquiposFijos';

export interface IEditEquipos extends IAtributosAdicionales {
    terminal: number;
    codigo_equipo: string;
    usuario: string;
    horario_detallado?: HorarioDetallado;
}

export interface IAtributosAdicionales {
    visibilidad_widget?: boolean;
    direccion?: string;
    correo?: string;
    telefono?: number;
    alto?: number;
    ancho?: number;
    largo?: number;
    latitud: number;
    longitud?: number;
    ciudad?: string;
    codigo_dane?: string;
    fijo_principal?: boolean;
    departamento?: string;
    codigo_droop?: string;
    dane_departamento?: string;
    subzona?: string;
    nombre?: string;
}
