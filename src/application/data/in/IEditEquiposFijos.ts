import { HorarioDetallado } from './iEquiposFijos';

export interface IEditEquipos extends IAtributosAdicionales {
    terminal: number;
    codigo_equipo: string;
    usuario_equipo: string;
    horario_detallado?: HorarioDetallado;
    segmento_actual?: number;
    nuevo_segmento?: number;
    retry?: boolean;
    scheduler?: boolean;
    id_transaccion?: number;
}

export interface IAtributosAdicionales {
    visualizacion_widget?: boolean;
    categoria?: number;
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
    especializacion?: number | null;
}
