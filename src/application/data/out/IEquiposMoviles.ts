export interface IEquipoMovilCreacion {
    nombre: string;
    codigo_equipo: string;
    usuario: string;
    id_categoria: number;
    terminal: number;
    id_atributos: string[];
    activo: boolean;
    exige_movil: boolean;
}

export interface errorsResponse {
    field?: string;
    cause: string;
    retry?: boolean;
}

export interface EquiposApiMessageResponse {
    isError: boolean;
    data: string;
    timestamp: string;
    cause: string;
}
