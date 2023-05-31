export interface DetalleHorario {
    dia: string;
    hora_inicio: string;
    hora_fin: string;
    venticuatro_horas: boolean;
    abierto: boolean;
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
    horario_detallado: DetalleHorario[];
    origen: string;
}
