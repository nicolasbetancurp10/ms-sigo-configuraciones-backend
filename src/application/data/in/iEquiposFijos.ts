export interface HorarioDetallado {
    Lunes: HorarioDia;
    Martes: HorarioDia;
    Miercoles: HorarioDia;
    Jueves: HorarioDia;
    Viernes: HorarioDia;
    Sabado: HorarioDia;
    Domingo: HorarioDia;
}
export interface HorarioDia {
    veinticuatro_horas: boolean;
    abierto: boolean;
    horarios: HorarioHoras[];
}

export interface HorarioHoras {
    horaInicio: string;
    horaFin: string;
}

export interface iEquiposFijos {
    categoria: number;
    terminal: number;
    nombre: string;
    codigo_droop: string;
    usuario_equipo: string;
    fijo_principal: string;
    correo: string;
    codigo_dane: string;
    departamento: string;
    ciudad: string;
    direccion: string;
    activo: boolean;
    telefono: string;
    largo: string;
    ancho: string;
    alto: string;
    dane_departamento: string;
    visualizacion_widget: boolean;
    horario_detallado: HorarioDetallado;
    origen: string;
    aliado?: boolean;
    id_segmento?: string;
    retry?: boolean;
    especializacion?: number;
    scheduler?: boolean;
    id_transaccion?: number;
}
