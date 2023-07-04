import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { IEquipoMovil, IEquipoSugerido, IEquiposEstado, iEquiposFijos } from '@application/data/in';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { EquipoRepository } from '@domain/repository';
import { filterRange, findFirstCodigoEquipo } from '@domain/services';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { errorsResponse } from '@application/data/out/IEquiposMoviles';

@injectable()
export class EquipoService {
    private equipoRepository = DEPENDENCY_CONTAINER.get<EquipoRepository>(TYPES.EquiposRepository);
    private geo = DEPENDENCY_CONTAINER.get(GeoApiClient);
    private equiposApi = DEPENDENCY_CONTAINER.get(EquiposApiClient);
    private consultaEquiposApiClient = DEPENDENCY_CONTAINER.get(EquiposConsultaApiClient);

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
    async createEquipoFijo(data: iEquiposFijos): Promise<Response<string | null | errorsResponse[]| errorsResponse>> {
        const geo = await this.geo.getGeo(data.direccion, data.codigo_dane);
        if (!geo) return Result.notOk([{ field: 'direccion', cause: 'No se pudo obtener la georeferenciación' }]);
        if (
            (geo.response.latitud === '0' && geo.response.longitud === '0') ||
            (!geo.response.latitud && !geo.response.longitud)
        )
            return Result.notOk([{ field: 'direccion', cause: 'No se pudo georeferenciar la dirección' }]);

        const equipos = EquipoFijoEntity.create(
            data,
            +geo.response.latitud,
            +geo.response.longitud,
            geo.response.subzona,
        );
        console.log(equipos);
        const equiposResponse = await this.equiposApi.createEquipo(equipos);
        if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
        if (equiposResponse.isError) return Result.notOk(equiposResponse.data);
        return Result.ok(equiposResponse.data);
    }

    async createEquipoMovil(data: IEquipoMovil): Promise<Response<string | null | errorsResponse[]>> {
        const entity = EquipoMovilEntity.create(data);
        const equiposResponse = await this.equiposApi.createEquipo(entity);
        if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
        if (equiposResponse.isError) return Result.notOk(equiposResponse.data);
        return Result.ok(equiposResponse.data);
    }

    async changeEstadoEquipo(data: IEquiposEstado): Promise<Response<string | null>> {
        const asociadoExist = await this.equipoRepository.getAsociado(`${data.asociado}-${data.terminal}`);
        const idAsociado = `${data.asociado}-${data.terminal}`;
        if (!asociadoExist)
            return Result.notOk(`No existe ningún equipo con asociación al código ${data.asociado}-${data.terminal}`);
        if (data.rondero) {
            const equipos = await this.consultaEquiposApiClient.getEquipo(data);
            const codigosEquiposToChange: string[] = [];
            equipos.forEach((e) => {
                codigosEquiposToChange.push(`${e.codigo_equipo}-${e.terminal}`);
            });
            codigosEquiposToChange.push(idAsociado);
            const codigosEquipos = codigosEquiposToChange.map((codigo) => `'${codigo}'`).join();
            console.log('codigosEquipos', codigosEquipos);
            this.equipoRepository.changeEstadoToAllRonderos(codigosEquipos, data.activo);
            return Result.ok(
                `Estado actualizado exitosamente del equipo ${data.asociado} y sus ${equipos.length} asociados`,
            );
        }
        this.equipoRepository.changeEstadoEquipo(idAsociado, data.activo);
        return Result.ok(`Estado actualizado exitosamente del equipo ${data.asociado}`);
    }
}
