import { IEquipoMovil } from '@application/data/in';
import { IEquipoMovilRemodel } from '@infrastructure/api-Equipos/equipos-parametrizacion';

export const remodel = (data: IEquipoMovil): IEquipoMovilRemodel => {
    return {
        id_segmento: data.id_segmento,
        codigo_droop: data.codigo_equipo,
        nombre: data.nombre,
        terminal: data.terminal,
        usuario_equipo: data.usuario,
    };
};
