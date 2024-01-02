export interface EquipoRondero {
    codigo_equipo: string;
    terminal: number;
    usuario: string;
    atributos?: Atributo[];
    id_asociado?: string;
    scheduler?: boolean;
    id_transaccion?: number;
}

export interface Atributo {
    id_atributo: number;
    nombre_campo: string;
    valor: string;
    tipo_validacion: string;
}

export interface EquipoMovilAliado {
    codigo_equipo: string;
    terminal: number;
    usuario: string;
    atributos?: Atributo[];
    id_segmento?: number;
    id_segmento_antes?: number;
    retry?: boolean;
    scheduler?: boolean;
    id_transaccion?: number;
}