export interface APIConsultaSegmentosResponse {
    isError: boolean;
    data: Registros[];
    timestamp: string;
}

export interface Registros {
    id_segmento: number;
    nombre_segmento: string;
    estado: boolean;
    equipos_asociados?: (equiposAsociados | null)[];
}

export interface equiposAsociados {
    codigo_equipo: string;
    terminal: string;
    activo: boolean;
    nombre: string;
}
