export interface APIConsultaAliadosResponse {
    isError: boolean;
    data: dataResponse;
    timestamp: string;
}

export interface Registros {
    nombre: string;
    codigo_terminal: number;
    nombre_terminal?: string;
    fecha_creacion?: string;
    estado: boolean;
    id_aliado: number;
}

export interface dataResponse {
    registros: Registros[];
}

export interface AliadoResponse<T = unknown> {
    isError: boolean;
    data?: T;
    timestamp?: string;
}
