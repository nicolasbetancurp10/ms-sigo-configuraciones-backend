import { HorarioDetallado, iEquiposFijos } from '@application/data/in';
import { AtributosAdicionales, AtributosOperativos } from '@application/data/out/IEquiposFijo';

export class EquipoFijoEntity {
    readonly codigo_equipo: string;
    readonly terminal: number;
    readonly id_categoria: number;
    readonly nombre: string;
    readonly activo: boolean;
    readonly tiene_atributos_adicionales: boolean;
    readonly tiene_horario_detallado: boolean;
    readonly atributos_adicionales: AtributosAdicionales[];
    readonly horario_detallado: HorarioDetallado;
    readonly atributos_operativos: AtributosOperativos[];
    readonly usuario: string;
    readonly origen: string;
    readonly id_transaccion: number;
    readonly especializacion?: number;

    constructor(data: iEquiposFijos, latitud: number, longitud: number, subzona: string) {
        this.codigo_equipo = data.codigo_droop;
        this.terminal = data.terminal;
        this.id_categoria = data.aliado ? 1 : data.categoria;
        this.nombre = data.nombre;
        this.activo = data.activo;
        this.tiene_atributos_adicionales = true;
        this.tiene_horario_detallado = true;
        this.atributos_adicionales = this.atributosAdicionales(data, latitud, longitud, subzona);
        this.horario_detallado = data.horario_detallado;
        this.atributos_operativos = this.atributosOperativos(data.aliado);
        this.usuario = data.usuario_equipo;
        this.origen = data.origen;
        this.id_transaccion = 1;
        this.especializacion = data.especializacion ? data.especializacion : undefined;
    }

    atributosOperativos(aliado: boolean | undefined): AtributosOperativos[] {
        const atributos_operativos: AtributosOperativos[] = [];
        atributos_operativos.push(
            {
                id_atributo: aliado ? '1-2' : '1-1',
                nombre_atributo: aliado ? 'externo' : 'interno',
                tipo_atributo: 'vinculo',
            },
            {
                id_atributo: '2-1',
                nombre_atributo: 'fijo',
                tipo_atributo: 'modalidad',
            },
            {
                id_atributo: '3-1',
                nombre_atributo: 'agrupada',
                tipo_atributo: 'estructura',
            },
            {
                id_atributo: aliado ? '4-2' : '4-1',
                nombre_atributo: aliado ? 'acuerdo' : 'nomina',
                tipo_atributo: 'liquidacion',
            },
            {
                id_atributo: '5-0',
                nombre_atributo: 'No aplica',
                tipo_atributo: 'transversal',
            },
        );
        return atributos_operativos;
    }

    atributosAdicionales(
        data: iEquiposFijos,
        latitud: number,
        longitud: number,
        subzona: string,
    ): AtributosAdicionales[] {
        const atributos_adicionales: AtributosAdicionales[] = [];
        atributos_adicionales.push(
            {
                id_atributo: 2,
                nombre_campo: 'direccion',
                valor: data.direccion,
                tipo_validacion: 'direccion',
            },
            {
                id_atributo: 3,
                nombre_campo: 'correo',
                valor: data.correo,
                tipo_validacion: 'email',
            },
            {
                id_atributo: 4,
                nombre_campo: 'telefono',
                valor: data.telefono,
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 7,
                nombre_campo: 'codigo_dane',
                valor: data.codigo_dane,
                tipo_validacion: 'alfanumerico',
            },
            {
                id_atributo: 8,
                nombre_campo: 'alto',
                valor: data.alto,
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 9,
                nombre_campo: 'ancho',
                valor: data.ancho,
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 10,
                nombre_campo: 'largo',
                valor: data.largo,
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 11,
                nombre_campo: 'latitud',
                valor: String(latitud),
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 12,
                nombre_campo: 'longitud',
                valor: String(longitud),
                tipo_validacion: 'numerico',
            },
            {
                id_atributo: 13,
                nombre_campo: 'ciudad',
                valor: data.ciudad,
                tipo_validacion: 'alfanumericotildes',
            },
            {
                id_atributo: 14,
                nombre_campo: 'visibilidad_widget',
                valor: String(data.visualizacion_widget),
                tipo_validacion: 'buleano',
            },
            {
                id_atributo: 16,
                nombre_campo: 'fijo_principal',
                valor: String(data.fijo_principal),
                tipo_validacion: 'buleano',
            },
            {
                id_atributo: 17,
                nombre_campo: 'subzona',
                valor: subzona,
                tipo_validacion: 'alfanumerico',
            },
            {
                id_atributo: 19,
                nombre_campo: 'departamento',
                valor: data.departamento,
                tipo_validacion: 'alfanumericotildes',
            },
            {
                id_atributo: 21,
                nombre_campo: 'dane_departamento',
                valor: data.dane_departamento,
                tipo_validacion: 'numerico',
            },
        );
        return atributos_adicionales;
    }

    static create(data: iEquiposFijos, latitud: number, longitud: number, subzona: string): EquipoFijoEntity {
        return new EquipoFijoEntity(data, latitud, longitud, subzona);
    }
}
