import { errorsResponse } from '@application/data/out/IEquiposMoviles';

export interface EquiposResponse {
    isError: boolean;
    data: errorsResponse[] | string;
}

export interface AsociarYModificarResponse {
    isError: boolean;
    data: string;
}

export interface EquiposResponseTime {
    isError: boolean;
    data: errorsResponse[] | string;
    timestamp: string;
}

export interface ResponseDataActivate {
    isError: boolean;
    data: {
        exitosos: string;
    };
    timestamp: string;
}

export interface IEquipoMovilRemodel {
    id_segmento?: string;
    codigo_droop: string;
    nombre: string;
    terminal: number;
    usuario_equipo: string;
}
