export interface IEquipoFijo {
    codigo_equipo: string;
    terminal: number;
    id_categoria: number;
    nombre: string;
    activo: boolean;
    tiene_atributos_adicionales: boolean;
    tiene_horario_detallado: boolean;
    atributos_adicionales: AtributosAdicionales[];
    horario_detallado: HorarioDetallado[];
    atributos_operativos: AtributosOperativos[];
    usuario: string;
    origen: string;
    id_transaccion: number;
}
export interface AtributosAdicionales {
    id_atributo: number;
    nombre_campo: string;
    valor: string;
    tipo_validacion: string;
}

export interface HorarioDetallado {
    dia: string;
    hora_inicio: string;
    hora_fin: string;
    veinticuatro_horas: boolean;
    abierto: boolean;
}

export interface AtributosOperativos {
    id_atributo: string;
    nombre_atributo: string;
    tipo_atributo: string;
}
