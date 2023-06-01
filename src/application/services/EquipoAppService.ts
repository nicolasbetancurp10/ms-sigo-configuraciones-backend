import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { IEquipoMovil, IEquipoSugerido, iEquiposFijos } from '@application/data/in';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { EquipoRepository } from '@domain/repository';
import { filterRange, findFirstCodigoEquipo } from '@domain/services';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';

@injectable()
export class EquipoService {
    private equipoRepository = DEPENDENCY_CONTAINER.get<EquipoRepository>(TYPES.EquiposRepository);
    private geo = DEPENDENCY_CONTAINER.get(GeoApiClient);
    private equiposApi = DEPENDENCY_CONTAINER.get(EquiposApiClient);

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
    async createEquipoFijo(data: iEquiposFijos): Promise<Response<string | null | string[]>> {
        const geo = await this.geo.getGeo(data.direccion, data.codigo_dane);
        console.log('GEO', geo);
        if (!geo) return Result.notOk('No se pudo obtener la georeferenciación');
        if (
            (geo.response.latitud === '0' && geo.response.longitud === '0') ||
            (!geo.response.latitud && !geo.response.longitud)
        )
            return Result.notOk('No se pudo georeferenciar la dirección');

        const equipos = EquipoFijoEntity.create(
            data,
            +geo.response.latitud,
            +geo.response.longitud,
            geo.response.subzona,
        );
        const equiposResponse = await this.equiposApi.createEquipo(equipos);
        console.log('EQUIPOS', equiposResponse);
        if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
        if (equiposResponse.isError) return Result.notOk(equiposResponse.data);
        return Result.ok(equiposResponse.data);
    }

    async createEquipoMovil(data: IEquipoMovil): Promise<Response<string | null | string[]>> {
        const entity = EquipoMovilEntity.create(data);
        const equiposResponse = await this.equiposApi.createEquipo(entity);
        console.log('EQUIPOS Movil', equiposResponse);
        if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
        if (equiposResponse.isError) return Result.notOk(equiposResponse.data);
        return Result.ok(equiposResponse.data);
    }
}
