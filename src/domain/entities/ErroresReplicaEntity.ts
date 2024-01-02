import { IErroresReplica } from '@domain/interfaces';

export class ErorresReplicaEntity {
    readonly id_transaccion: number | null;
    readonly equipo: string | null | undefined;
    readonly terminal: number | null;
    readonly empleado: string | null;
    readonly tabla: string | null;
    readonly repositorio: string | null;
    readonly query: string | null;
    readonly error: string | null | Error;

    constructor(data: IErroresReplica) {
        this.id_transaccion = data.id_transaccion;
        this.equipo = data.equipo;
        this.terminal = data.terminal;
        this.empleado = data.empleado;
        this.tabla = data.tabla;
        this.repositorio = data.repositorio;
        this.query = data.query;
        this.error = data.error;
    }

    static create(data: IErroresReplica): ErorresReplicaEntity {
        return new ErorresReplicaEntity(data);
    }
}
