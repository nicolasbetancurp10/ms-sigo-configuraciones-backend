import { Atributo, EquipoRondero } from '@application/data/in';

export class EquiposRonderosEntity {
    readonly codigo_equipo: string;
    readonly terminal: number;
    readonly usuario: string;
    readonly atributos: Atributo[];

    constructor(data: EquipoRondero) {
        this.codigo_equipo = data.codigo_equipo;
        this.terminal = data.terminal;
        this.usuario = data.usuario;
        this.atributos = data.atributos;
    }

    static create(data: EquipoRondero): EquiposRonderosEntity {
        return new EquiposRonderosEntity(data);
    }
}
