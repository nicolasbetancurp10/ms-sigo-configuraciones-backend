// import { IEquiposEstado } from '@application/data/in';

export interface EquipoRepository {
    getEquipByTerminal(terminal: number): Promise<number[]>;
    getAsociado(asociado: string): Promise<boolean>;
    changeEstadoToAllRonderos(codigos_equipo: string, activo: boolean): Promise<void>;
    changeEstadoEquipo(codigo_equipo: string, activo: boolean): Promise<void>;
    getTieneAsociado(codigo_equipo: string, terminal: number): Promise<boolean | null>;
    getCodigoAsociacion(): Promise<number[]>;
}
