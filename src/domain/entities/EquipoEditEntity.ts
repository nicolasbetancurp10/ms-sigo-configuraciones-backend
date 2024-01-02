import { HorarioDetallado, IAtributosAdicionales, IEditEquipos } from '@application/data/in';
import { AtributosAdicionales } from '@application/data/out/IEquiposFijo';

export class EquipoEditEntity {
    readonly terminal: number;
    readonly codigo_equipo: string;
    readonly usuario: string;
    horario_detallado?: HorarioDetallado | null;
    atributos?: AtributosAdicionales[];

    constructor(data: IEditEquipos) {
        this.terminal = data.terminal;
        this.codigo_equipo = data.codigo_equipo;
        this.usuario = data.usuario_equipo;
        this.horario_detallado = data.horario_detallado ? data.horario_detallado : null;
        this.atributos = data ? this.atributosAdicionales(data, data.horario_detallado ? true : false) : [];
    }

    atributosAdicionales(atributos: IAtributosAdicionales, horario_detallado: boolean): AtributosAdicionales[] {
        const atributos_adicionales: AtributosAdicionales[] | null = [];
        if (atributos.alto !== undefined)
            atributos_adicionales.push({
                id_atributo: 8,
                nombre_campo: 'alto',
                valor: String(atributos.alto),
                tipo_validacion: 'numerico',
            });
        if (atributos.ancho !== undefined)
            atributos_adicionales.push({
                id_atributo: 9,
                nombre_campo: 'ancho',
                valor: String(atributos.ancho),
                tipo_validacion: 'numerico',
            });
        if (atributos.largo !== undefined)
            atributos_adicionales.push({
                id_atributo: 10,
                nombre_campo: 'largo',
                valor: String(atributos.largo),
                tipo_validacion: 'numerico',
            });
        if (atributos.ciudad)
            atributos_adicionales.push({
                id_atributo: 13,
                nombre_campo: 'ciudad',
                valor: atributos.ciudad,
                tipo_validacion: 'alfanumericotildes',
            });
        if (atributos.codigo_dane)
            atributos_adicionales.push({
                id_atributo: 7,
                nombre_campo: 'codigo_dane',
                valor: String(atributos.codigo_dane),
                tipo_validacion: 'alfanumerico',
            });
        if (atributos.codigo_droop)
            atributos_adicionales.push({
                id_atributo: 20,
                nombre_campo: 'codigo_droop',
                valor: String(atributos.codigo_droop),
                tipo_validacion: 'alfanumerico',
            });
        if (atributos.correo)
            atributos_adicionales.push({
                id_atributo: 3,
                nombre_campo: 'correo',
                valor: atributos.correo,
                tipo_validacion: 'email',
            });
        if (atributos.dane_departamento)
            atributos_adicionales.push({
                id_atributo: 21,
                nombre_campo: 'dane_departamento',
                valor: String(atributos.dane_departamento),
                tipo_validacion: 'numerico',
            });
        if (atributos.departamento)
            atributos_adicionales.push({
                id_atributo: 19,
                nombre_campo: 'departamento',
                valor: atributos.departamento,
                tipo_validacion: 'alfanumericotildes',
            });
        if (atributos.direccion)
            atributos_adicionales.push({
                id_atributo: 2,
                nombre_campo: 'direccion',
                valor: atributos.direccion,
                tipo_validacion: 'direccion',
            });
        if (atributos.fijo_principal === false || atributos.fijo_principal === true)
            atributos_adicionales.push({
                id_atributo: 16,
                nombre_campo: 'fijo_principal',
                valor: String(atributos.fijo_principal),
                tipo_validacion: 'buleano',
            });
        if (atributos.latitud)
            atributos_adicionales.push({
                id_atributo: 11,
                nombre_campo: 'latitud',
                valor: String(atributos.latitud),
                tipo_validacion: 'numerico',
            });
        if (atributos.longitud)
            atributos_adicionales.push({
                id_atributo: 12,
                nombre_campo: 'longitud',
                valor: String(atributos.longitud),
                tipo_validacion: 'numerico',
            });
        if (atributos.subzona)
            atributos_adicionales.push({
                id_atributo: 17,
                nombre_campo: 'subzona',
                valor: atributos.subzona,
                tipo_validacion: 'alfanumerico',
            });
        if (atributos.nombre)
            atributos_adicionales.push({
                id_atributo: 200,
                nombre_campo: 'nombre',
                valor: atributos.nombre,
                tipo_validacion: 'nombre',
            });
        if (atributos.especializacion || atributos.especializacion === null)
            atributos_adicionales.push({
                id_atributo: 500,
                nombre_campo: 'especializacion',
                valor: atributos.especializacion ? String(atributos.especializacion) : 'null',
                tipo_validacion: 'numericonull',
            });
        if (atributos.telefono)
            atributos_adicionales.push({
                id_atributo: 4,
                nombre_campo: 'telefono',
                valor: String(atributos.telefono),
                tipo_validacion: 'telefono',
            });
        if (atributos.visualizacion_widget === false || atributos.visualizacion_widget === true)
            atributos_adicionales.push({
                id_atributo: 14,
                nombre_campo: 'visibilidad_widget',
                valor: String(atributos.visualizacion_widget),
                tipo_validacion: 'buleano',
            });
        atributos_adicionales.length === 0 ? [] : atributos_adicionales;
        if (atributos_adicionales.length === 0 && !horario_detallado)
            throw new Error('Debe enviar al menos un atributo para modificar');
        return atributos_adicionales;
    }

    static create(data: IEditEquipos): EquipoEditEntity {
        return new EquipoEditEntity(data);
    }
}
