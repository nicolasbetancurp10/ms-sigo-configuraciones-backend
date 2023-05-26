import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { IEquipoMovil, IEquipoSugerido, iEquiposFijos } from '@application/data/in';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { EquipoRepository } from '@domain/repository';
import { filterRange, findFirstCodigoEquipo } from '@domain/services';

@injectable()
export class EquipoService {
    private equipoRepository = DEPENDENCY_CONTAINER.get<EquipoRepository>(TYPES.EquiposRepository);

    async codigoEquipoSuggested(data: IEquipoSugerido): Promise<Response<number | null | string[]>> {
        const errores = await this.dataErrors(data);
        if (errores.length > 0) return Result.notOk(errores);
        const allCodigoEquipos = await this.equipoRepository.getEquipByTerminal(data.terminal);
        const equiposInRange = filterRange(allCodigoEquipos, data.inicio, data.fin);
        const codigoEquipoSuggested = findFirstCodigoEquipo(equiposInRange, data.fin, data.inicio);
        if (!codigoEquipoSuggested) return Result.ok(0);
        return Result.ok(+codigoEquipoSuggested);
    }

    async dataErrors(data: IEquipoSugerido) {
        const errores = [];
        if (isNaN(data.fin) || isNaN(data.inicio) || isNaN(data.terminal))
            errores.push('Solo se permiten valores numéricos');
        if (data.fin < 0 || data.inicio < 0) errores.push('No es permitido ingresar números negativos');
        if (data.fin < data.inicio) errores.push('El rango inicio no puede ser mayor al rango fin');
        return errores;
    }
    async createEquipoFijo(data: iEquiposFijos): Promise<Response<string | null>> {
        console.log('DAAATA', data);
        return Result.ok('Equipo creado');
    }

    async createEquipoMovil(data: IEquipoMovil): Promise<Response<string | null>> {
        console.log(data);
        return Result.ok('Equipo creado');
    }
}
