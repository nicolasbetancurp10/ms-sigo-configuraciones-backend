export interface ITransaccion {
    equipo: string | null | undefined;
    terminal: number | null;
    equipo_fijo: boolean | null;
    tabla_equipos: boolean | null;
    tabla_gtequipos: boolean | null;
    coleccion_widgetdroop: boolean | null;
    payload: string | null;
    response: string | null;
    tiempo_respuesta: number | null;
    usuario: string | null;
    origen_app: string | null;
    accion: string | null;
}
