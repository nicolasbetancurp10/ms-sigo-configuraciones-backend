export interface IEquiposRonderos {
    nombre: string;
    codigo_equipo: string;
    terminal: number;
    asociado: string;
    usuario: string;
    activo: boolean;
    especializacion?: number;
    scheduler?: boolean;
    id_transaccion?: number;
}
