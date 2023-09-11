export interface IEquipoMovil {
    nombre: string;
    codigo_equipo: string;
    usuario: string;
    id_categoria: number;
    terminal: number;
    id_atributos: string[];
    activo: boolean;
    exige_movil: boolean;
    origen: string;
    aliado?: boolean;
    retry?: boolean;
    id_segmento?: string;
}
