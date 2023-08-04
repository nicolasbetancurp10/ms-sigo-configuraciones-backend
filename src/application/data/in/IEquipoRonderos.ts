export interface EquipoRondero {
    codigo_equipo: string;
    terminal: number;
    usuario: string;
    atributos: Atributo[];
}

export interface Atributo {
    id_atributo: number;
    nombre_campo: string;
    valor: string;
    tipo_validacion: string;
}
