import { Atributo, EquipoRondero } from '@application/data/in';

export class EquiposRonderosEntity {
    readonly codigo_equipo: string;
    readonly terminal: number;
    readonly usuario: string;
    readonly atributos?: Atributo[];
    readonly id_asociado?: string;

    constructor(data: EquipoRondero) {
        this.codigo_equipo = data.codigo_equipo;
        this.terminal = data.terminal;
        this.usuario = data.usuario;
        this.atributos = data.atributos;
        this.id_asociado = data.id_asociado;
    }

    static create(data: EquipoRondero): EquiposRonderosEntity {
        return new EquiposRonderosEntity(data);
    }
}
