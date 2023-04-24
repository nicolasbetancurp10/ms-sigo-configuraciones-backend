import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { IEquipoSugerido } from '@application/data/in';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { EquipoRepository } from '@domain/repository';
import { filterRange, findFirstCodigoEquipo } from '@domain/services';

@injectable()
export class EquipoService {
    private equipoRepository = DEPENDENCY_CONTAINER.get<EquipoRepository>(TYPES.EquiposRepository);

    async codigoEquipoSuggested(data: IEquipoSugerido): Promise<Response<number | null>> {
        const allCodigoEquipos = await this.equipoRepository.getEquipByTerminal(data.terminal);
        const equiposInRange = filterRange(allCodigoEquipos, data.inicio, data.fin);
        const codigoEquipoSuggested = findFirstCodigoEquipo(equiposInRange, data.fin, data.inicio);
        if (!codigoEquipoSuggested) return Result.ok(0);
        return Result.ok(codigoEquipoSuggested);
    }
}
