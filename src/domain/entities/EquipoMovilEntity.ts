import { IEquipoMovil } from '@application/data/in';
import { AtributosOperativos } from '@application/data/out/IEquiposFijo';

export class EquipoMovilEntity {
    readonly codigo_equipo: string;
    readonly terminal: number;
    readonly id_categoria: number;
    readonly nombre: string;
    readonly activo: boolean;
    readonly tiene_atributos_adicionales: boolean;
    readonly tiene_horario_detallado: boolean;
    readonly usuario: string;
    readonly origen: string;
    readonly id_transaccion: number;
    readonly atributos_operativos: AtributosOperativos[];
    readonly especializacion?: number;

    constructor(data: IEquipoMovil) {
        this.codigo_equipo = data.codigo_equipo;
        this.terminal = data.terminal;
        this.id_categoria = data.id_categoria;
        this.nombre = data.nombre;
        this.activo = data.activo;
        this.tiene_atributos_adicionales = false;
        this.tiene_horario_detallado = false;
        this.usuario = data.usuario;
        this.origen = data.origen;
        this.id_transaccion = 1;
        this.atributos_operativos = this.atributosOperativos(data.id_atributos);
        this.especializacion = data.especializacion ? data.especializacion : undefined;
    }

    atributosOperativos(data: string[]): AtributosOperativos[] {
        const atributos_operativos: AtributosOperativos[] = [];
        atributos_operativos.push(
            {
                id_atributo: data[0],
                nombre_atributo: 'interno',
                tipo_atributo: 'vinculo',
            },
            {
                id_atributo: data[1],
                nombre_atributo: 'movil',
                tipo_atributo: 'modalidad',
            },
            {
                id_atributo: data[2],
                nombre_atributo: 'agrupada',
                tipo_atributo: 'estrubtura',
            },
            {
                id_atributo: data[3],
                nombre_atributo: 'nomina',
                tipo_atributo: 'liquidacion',
            },
            {
                id_atributo: data[4],
                nombre_atributo: 'No aplica',
                tipo_atributo: 'transversal',
            },
        );
        return atributos_operativos;
    }

    static create(data: IEquipoMovil): EquipoMovilEntity {
        return new EquipoMovilEntity(data);
    }
}
