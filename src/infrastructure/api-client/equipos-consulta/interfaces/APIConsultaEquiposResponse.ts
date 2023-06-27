export interface APIConsultaEquiposResponse {
    isError: boolean;
    data: ResponseConsultaEquipos[];
    timestamp: string;
}

export interface ResponseConsultaEquipos {
    terminal: string;
    codigo_equipo: string;
    nombre: string;
    codigo_asociacion: number;
    nombre_asociacion: string;
    asociado: string;
    activo: boolean;
}
