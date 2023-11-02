export interface IErroresReplica {
    id_transaccion: number | null;
    equipo?: string | null;
    terminal: number | null;
    empleado: string | null;
    tabla: string | null;
    repositorio: string | null;
    query: string | null;
    error: string | null | Error;
}
