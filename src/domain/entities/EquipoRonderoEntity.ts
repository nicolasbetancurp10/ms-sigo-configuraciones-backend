import { IEquiposRonderos } from '@application/data/in';
import { AtributosOperativos } from '@application/data/out/IEquiposFijo';

export class EquipoRonderoEntity {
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
    readonly tiene_asociacion: boolean;
    readonly especializacion?: number;

    constructor(data: IEquiposRonderos) {
        this.codigo_equipo = data.codigo_equipo;
        this.terminal = data.terminal;
        this.id_categoria = 1;
        this.nombre = data.nombre;
        this.activo = data.activo;
        this.tiene_atributos_adicionales = false;
        this.tiene_horario_detallado = false;
        this.usuario = data.usuario;
        this.origen = 'sigo-configuraciones-backend';
        this.id_transaccion = 1;
        this.atributos_operativos = this.atributosOperativos();
        this.tiene_asociacion = true;
        this.especializacion = data.especializacion ? data.especializacion : undefined;
    }

    atributosOperativos(): AtributosOperativos[] {
        const atributos_operativos: AtributosOperativos[] = [];
        atributos_operativos.push(
            {
                id_atributo: '1-1',
                nombre_atributo: 'interno',
                tipo_atributo: 'vinculo',
            },
            {
                id_atributo: '2-2',
                nombre_atributo: 'movil',
                tipo_atributo: 'modalidad',
            },
            {
                id_atributo: '3-1',
                nombre_atributo: 'agrupada',
                tipo_atributo: 'estructura',
            },
            {
                id_atributo: '4-1',
                nombre_atributo: 'nomina',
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

    static create(data: IEquiposRonderos): EquipoRonderoEntity {
        return new EquipoRonderoEntity(data);
    }
}
