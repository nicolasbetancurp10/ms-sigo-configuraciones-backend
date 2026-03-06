import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import {
    EquipoMovilAliado,
    EquipoRondero,
    IEditEquipos,
    IEquipoExisting,
    IEquipoMovil,
    IEquipoSugerido,
    IEquiposEstado,
    IEquiposRonderos,
    iEquiposFijos,
} from '@application/data/in';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { AuditoriaRepository, EquipoRepository, GtEquiposRepository } from '@domain/repository';
import { filterRange, findFirstCodigoEquipo } from '@domain/services';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import {
    EquipoEditEntity,
    EquipoFijoEntity,
    EquipoRonderoEntity,
    ErorresReplicaEntity,
    TransaccionEntity,
} from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { errorsResponse } from '@application/data/out/IEquiposMoviles';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { EquiposRonderosEntity } from '@domain/entities/EquiposRonderosEntity';
import { remodel } from '@application/util/remodelEquipomovil';
import { aliadoErrorToString } from '@application/util/helpers';
import { AliadoResponse } from '@infrastructure/api-client/aliados/interfaces/APIConsultaEquiposResponse';

@injectable()
export class EquipoService {
    private equipoRepository = DEPENDENCY_CONTAINER.get<EquipoRepository>(TYPES.EquiposRepository);
    private GtRepository = DEPENDENCY_CONTAINER.get<GtEquiposRepository>(TYPES.GtRepository);
    private geo = DEPENDENCY_CONTAINER.get(GeoApiClient);
    private equiposApi = DEPENDENCY_CONTAINER.get(EquiposApiClient);
    private consultaEquiposApiClient = DEPENDENCY_CONTAINER.get(EquiposConsultaApiClient);
    private aliadoApiClient = DEPENDENCY_CONTAINER.get(AliadosApiClient);
    private auditoriaRepository = DEPENDENCY_CONTAINER.get<AuditoriaRepository>(TYPES.AuditoriaRepository);

    async codigoEquipoSuggested(data: IEquipoSugerido): Promise<Response<number | null | string[]>> {
        const errores = await this.dataErrors(data);
        if (errores.length > 0) return Result.notOk(errores);
        const allCodigoEquipos = await this.equipoRepository.getEquipByTerminal(data.terminal);
        const equiposInRange = filterRange(allCodigoEquipos, data.inicio, data.fin);
        const codigoEquipoSuggested = findFirstCodigoEquipo(equiposInRange, data.fin, data.inicio);
        if (!codigoEquipoSuggested) return Result.ok(0);
        return Result.ok(+codigoEquipoSuggested);
    }

    async codigoEquipoExisting(data: IEquipoExisting): Promise<Response<boolean | null>> {
        const GtResponse = await this.GtRepository.existingEquipo(data);
        return Result.okBoolean(GtResponse);
    }

    async dataErrors(data: IEquipoSugerido) {
        const errores = [];
        if (isNaN(data.fin) || isNaN(data.inicio) || isNaN(data.terminal))
            errores.push('Solo se permiten valores numéricos');
        if (data.fin < 0 || data.inicio < 0) errores.push('No es permitido ingresar números negativos');
        if (data.fin < data.inicio) errores.push('El rango inicio no puede ser mayor al rango fin');
        return errores;
    }
    async createEquipoFijo(data: iEquiposFijos): Promise<Response<string | null | errorsResponse[] | errorsResponse>> {
        const geo = await this.geo.getGeo(data.direccion, data.codigo_dane);
        if (!geo) return Result.notOk([{ field: 'direccion', cause: 'dirección no georreferenciada' }]);
        if (
            (geo.response.latitud === '0' && geo.response.longitud === '0') ||
            (!geo.response.latitud && !geo.response.longitud)
        )
            return Result.notOk([{ field: 'direccion', cause: 'dirección no georreferenciada' }]);
        if (!data.retry) {
            let equiposResponse = null;
            if (!data.scheduler) {
                const equipos = EquipoFijoEntity.create(
                    data,
                    +geo.response.latitud,
                    +geo.response.longitud,
                    geo.response.zona_postal,
                );
                equiposResponse = await this.equiposApi.createEquipo(equipos);
                if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
                if (equiposResponse.isError) return Result.notOk(equiposResponse.data);
            }
            if (data.aliado) {
                if (!data.id_segmento) return Result.notOk('El id_segmento es obligatorio cuando es droop aliado');
                const response = await this.aliadoApiClient.relateAliado(data, false);
                if (
                    (response as AliadoResponse).isError === true ||
                    (typeof response === 'string' && response.includes('Error'))
                ) {
                    let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                    if (!data.scheduler) {
                        const transaccion = TransaccionEntity.create({
                            equipo: data.codigo_droop,
                            terminal: data.terminal,
                            equipo_fijo: null,
                            tabla_equipos: true,
                            tabla_gtequipos: null,
                            coleccion_widgetdroop: null,
                            payload: JSON.stringify(data),
                            response: 'Fallo al asociar en aliados.',
                            tiempo_respuesta: null,
                            usuario: null,
                            origen_app: 'cm-maestros-equipos-backend',
                            accion: 'ASOCIAR EQUIPO DROOP ALIADOS',
                        });
                        idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                        if (idAuditoriaTransaction) {
                            const erroresEntity = ErorresReplicaEntity.create({
                                id_transaccion: idAuditoriaTransaction,
                                equipo: data.codigo_droop,
                                terminal: data.terminal,
                                empleado: data.usuario_equipo,
                                tabla: 'Dominio aliados',
                                repositorio: 'aliados',
                                query: JSON.stringify(data),
                                error: aliadoErrorToString(response),
                            });
                            this.auditoriaRepository.insertErrorReplica(erroresEntity);
                            return Result.notOk('No se pudo asociar en aliados.');
                        }
                    }
                    return Result.notOkAliado(aliadoErrorToString(response));
                }
            }
            if (equiposResponse) return Result.ok(equiposResponse.data);
        }
        if (data.aliado) {
            if (!data.id_segmento) return Result.notOk('El id_segmento es obligatorio cuando es droop aliado');
            const response = await this.aliadoApiClient.relateAliado(data, false);
            if (
                (response as AliadoResponse).isError === true ||
                (typeof response === 'string' && response.includes('Error'))
            ) {
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_droop,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar en aliados.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'ASOCIAR EQUIPO DROOP ALIADOS',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_droop,
                            terminal: data.terminal,
                            empleado: data.usuario_equipo,
                            tabla: 'Dominio aliados',
                            repositorio: 'aliados',
                            query: JSON.stringify(data),
                            error: aliadoErrorToString(response),
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                        return Result.notOk('No se pudo asociar en aliados.');
                    }
                }
                return Result.notOkAliado(aliadoErrorToString(response));
            }
        }
        return Result.ok('Equipo asociado con exito');
    }

    async editEquipoFijo(data: IEditEquipos): Promise<Response<string | null | errorsResponse[] | errorsResponse>> {
        let responseUpdate = null;
        let responseUpdateAsociacion = null;
        if (data.retry) {
            if (data.nuevo_segmento && data.segmento_actual) {
                return this.editAsociacion(data);
            }
        }

        if (data.direccion) {
            if (!data.codigo_dane)
                return Result.notOk([{ field: 'codigo_dane', cause: 'El codigo_dane es requerido' }]);
            const geo = await this.geo.getGeo(data.direccion, data.codigo_dane);
            if (!geo) return Result.notOk([{ field: 'direccion', cause: 'dirección no georreferenciada' }]);
            if (
                (geo.response.latitud === '0' && geo.response.longitud === '0') ||
                (!geo.response.latitud && !geo.response.longitud)
            )
                return Result.notOk([{ field: 'direccion', cause: 'dirección no georreferenciada' }]);
            data.latitud = +geo.response.latitud;
            data.longitud = +geo.response.longitud;
            data.subzona = geo.response.subzona;
        }
        if (
            data.visualizacion_widget !== undefined ||
            data.direccion ||
            data.correo ||
            data.telefono ||
            data.alto ||
            data.ancho ||
            data.largo ||
            data.latitud ||
            data.longitud ||
            data.ciudad ||
            data.codigo_dane ||
            data.fijo_principal !== undefined ||
            data.departamento ||
            data.codigo_droop ||
            data.dane_departamento ||
            data.subzona ||
            data.nombre ||
            data.horario_detallado ||
            data.especializacion === null ||
            data.especializacion
        ) {
            const equipos = EquipoEditEntity.create(data);
            !equipos.horario_detallado ? delete equipos.horario_detallado : equipos.horario_detallado;
            responseUpdate = await this.equiposApi.modifyEquipo(equipos);
            if (!responseUpdate) return Result.notOk('El servicio de modificar se encuentra caído');
        }

        if (data.segmento_actual && data.nuevo_segmento) {
            responseUpdateAsociacion = await this.editAsociacion(data);
            return responseUpdateAsociacion;
        }

        if (responseUpdate?.includes('éxito')) return Result.ok(responseUpdate);
        if (!responseUpdate && responseUpdateAsociacion) return Result.ok('Asociación modificada con éxito.');
        return Result.notOk(responseUpdate);
    }

    async editAsociacion(data: IEditEquipos): Promise<Response<string | null>> {
        try {
            const reasociacion = await this.aliadoApiClient.editAsociacion(
                `${data.codigo_equipo}-${data.terminal}`,
                data.segmento_actual,
                data.nuevo_segmento,
            );
            if ((reasociacion as AliadoResponse).isError) {
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar en aliados.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'EDITAR ASOCIACION EQUIPO DROOP ALIADOS',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            empleado: data.usuario_equipo,
                            tabla: 'Dominio aliados',
                            repositorio: 'aliados',
                            query: JSON.stringify(data),
                            error: aliadoErrorToString(reasociacion),
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                    }
                }
                return Result.notOk('Error en la modificación de asociación del equipo, solicitar soporte.');
            }
            if (typeof reasociacion === 'string' && reasociacion.includes('Error')) {
                if (data.retry) {
                    return Result.notOkAliado(
                        `Error en la modificación del equipo ${data.codigo_equipo}-${data.terminal} en el servicio de asociación. Reintentar.`,
                    );
                }
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar en aliados.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'EDITAR ASOCIACION EQUIPO DROOP ALIADOS',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            empleado: data.usuario_equipo,
                            tabla: 'Dominio aliados',
                            repositorio: 'aliados',
                            query: JSON.stringify(data),
                            error: aliadoErrorToString(reasociacion),
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                    }
                }
                return Result.notOkAliado('El servicio para la modificación de la asociación se encuentra caído.');
            }
            if (data.retry) return Result.ok('Asociación modificada con éxito.');
            return Result.ok('Equipo modificado con éxito.');
        } catch {
            return Result.notOkAliado(
                `Error en la modificación del equipo ${data.codigo_equipo}-${data.terminal} en el servicio de asociación. Reintentar.`,
            );
        }
    }

    async editAsociacionMovil(data: EquipoMovilAliado): Promise<Response<string | null>> {
        try {
            const reasociacion = await this.aliadoApiClient.editAsociacion(
                `${data.codigo_equipo}-${data.terminal}`,
                data.id_segmento_antes,
                data.id_segmento,
            );

            if ((reasociacion as AliadoResponse).isError) {
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar en aliados.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'EDITAR ASOCIACION EQUIPO MOVIL ALIADOS',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            empleado: data.usuario,
                            tabla: 'Dominio aliados',
                            repositorio: 'aliados',
                            query: JSON.stringify(data),
                            error: aliadoErrorToString(reasociacion),
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                    }
                }
                return Result.notOk('Error en la modificación de asociación del equipo, solicitar soporte.');
            }

            if (!reasociacion) {
                if (data.retry) {
                    return Result.notOkAliado(
                        `Error en la modificación del equipo ${data.codigo_equipo}-${data.terminal} en el servicio de asociación. Reintentar.`,
                    );
                }
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar en aliados.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'EDITAR ASOCIACION EQUIPO MOVIL ALIADOS',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            empleado: data.usuario,
                            tabla: 'Dominio aliados',
                            repositorio: 'aliados',
                            query: JSON.stringify(data),
                            error: aliadoErrorToString(reasociacion),
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                    }
                }
                return Result.notOkAliado('El servicio para la modificación de la asociación se encuentra caído.');
            }

            if (data.retry) return Result.ok('Asociación modificada con éxito.');
            return Result.ok('Equipo modificado con éxito.');
        } catch {
            return Result.notOkAliado(
                `Error en la modificación del equipo ${data.codigo_equipo}-${data.terminal} en el servicio de asociación. Reintentar.`,
            );
        }
    }

    async createEquipoMovil(data: IEquipoMovil): Promise<Response<string | null | errorsResponse[]>> {
        if (!data.retry) {
            const entity = EquipoMovilEntity.create(data);
            const equiposResponse = await this.equiposApi.createEquipo(entity);
            if (!equiposResponse) return Result.notOk('No se pudo crear el equipo');
            if (equiposResponse.isError) return Result.notOk(equiposResponse.data);

            if (data.aliado) {
                try {
                    if (!data.id_segmento) return Result.notOk('El id_segmento es obligatorio cuando es movil aliado');
                    const response = await this.aliadoApiClient.relateAliado(remodel(data), true);

                    if (
                        (response as AliadoResponse).isError === true ||
                        (typeof response === 'string' && response.includes('Error'))
                    ) {
                        let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                        if (!data.scheduler) {
                            const transaccion = TransaccionEntity.create({
                                equipo: data.codigo_equipo,
                                terminal: data.terminal,
                                equipo_fijo: null,
                                tabla_equipos: true,
                                tabla_gtequipos: null,
                                coleccion_widgetdroop: null,
                                payload: JSON.stringify(data),
                                response: 'Fallo al asociar en aliados.',
                                tiempo_respuesta: null,
                                usuario: null,
                                origen_app: 'cm-maestros-equipos-backend',
                                accion: 'ASOCIAR EQUIPO MOVIL ALIADOS',
                            });
                            idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                            if (idAuditoriaTransaction) {
                                const erroresEntity = ErorresReplicaEntity.create({
                                    id_transaccion: idAuditoriaTransaction,
                                    equipo: data.codigo_equipo,
                                    terminal: data.terminal,
                                    empleado: data.usuario,
                                    tabla: 'Dominio aliados',
                                    repositorio: 'aliados',
                                    query: JSON.stringify(data),
                                    error: aliadoErrorToString(response),
                                });
                                this.auditoriaRepository.insertErrorReplica(erroresEntity);
                            }
                        }
                        return Result.notOk('Error en la asociacion del equipo, solicitar soporte');
                    }
                    return Result.ok('Equipo creado con éxito.');
                } catch {
                    return Result.notOkAliado('Error en la asociacion del equipo, reintentar');
                }
            }
        }

        if (data.retry) {
            try {
                if (!data.id_segmento) return Result.notOk('El id_segmento es obligatorio cuando es movil aliado');
                const response = await this.aliadoApiClient.relateAliado(remodel(data), true);

                if (
                    (response as AliadoResponse).isError === true ||
                    (typeof response === 'string' && response.includes('Error'))
                ) {
                    let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                    if (!data.scheduler) {
                        const transaccion = TransaccionEntity.create({
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            equipo_fijo: null,
                            tabla_equipos: true,
                            tabla_gtequipos: null,
                            coleccion_widgetdroop: null,
                            payload: JSON.stringify(data),
                            response: 'Fallo al asociar en aliados.',
                            tiempo_respuesta: null,
                            usuario: null,
                            origen_app: 'cm-maestros-equipos-backend',
                            accion: 'ASOCIAR EQUIPO MOVIL ALIADOS',
                        });
                        idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                        if (idAuditoriaTransaction) {
                            const erroresEntity = ErorresReplicaEntity.create({
                                id_transaccion: idAuditoriaTransaction,
                                equipo: data.codigo_equipo,
                                terminal: data.terminal,
                                empleado: data.usuario,
                                tabla: 'Dominio aliados',
                                repositorio: 'aliados',
                                query: JSON.stringify(data),
                                error: aliadoErrorToString(response),
                            });
                            this.auditoriaRepository.insertErrorReplica(erroresEntity);
                        }
                    }
                    return Result.notOk('Error en la asociacion del equipo, solicitar soporte');
                }

                return Result.ok('Equipo asociado con exito');
            } catch {
                return Result.notOkAliado('Error en la asociacion del equipo, reintentar');
            }
        }

        return Result.ok('Equipo creado con exito');
    }

    async editEquipoRondero(data: EquipoRondero): Promise<Response<string | null | errorsResponse[]>> {
        const ronderoEntity = EquiposRonderosEntity.create(data);
        if (data.atributos) {
            const equiposResponse = await this.equiposApi.modifyEquipoRondero(ronderoEntity);
            if (!equiposResponse) return Result.notOk('Error en la actulizacion de rondero por servicio caido ');
            if (equiposResponse.isError === true) return Result.notOk(equiposResponse.data);
        }
        if (data.id_asociado) {
            const equiposResponse = await this.equiposApi.modifyEquipoRonderoAsociacion(ronderoEntity);
            if (!equiposResponse) {
                let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
                if (!data.scheduler) {
                    const transaccion = TransaccionEntity.create({
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        equipo_fijo: null,
                        tabla_equipos: true,
                        tabla_gtequipos: null,
                        coleccion_widgetdroop: null,
                        payload: JSON.stringify(data),
                        response: 'Fallo al asociar rondero.',
                        tiempo_respuesta: null,
                        usuario: null,
                        origen_app: 'cm-maestros-equipos-backend',
                        accion: 'EDITAR ASOCIACION',
                    });
                    idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                    if (idAuditoriaTransaction) {
                        const erroresEntity = ErorresReplicaEntity.create({
                            id_transaccion: idAuditoriaTransaction,
                            equipo: data.codigo_equipo,
                            terminal: data.terminal,
                            empleado: data.usuario,
                            tabla: 'asociacion_equipos',
                            repositorio: 'asociacion_equipos_repository',
                            query: JSON.stringify(data),
                            error: 'Error en la actulizacion de rondero por servicio caido ',
                        });
                        this.auditoriaRepository.insertErrorReplica(erroresEntity);
                    }
                }
                return Result.notOk('Error en la actulizacion de rondero por servicio caido ');
            }
            if (equiposResponse.isError === true) return Result.notOk(equiposResponse.data);
        }
        return Result.ok('Equipo modificado con exito');
    }

    async editEquipoAliadoMovil(data: EquipoMovilAliado): Promise<Response<string | null | errorsResponse[]>> {
        if (data.retry) {
            if (data.id_segmento && data.id_segmento_antes) {
                const equiposResponse = await this.editAsociacionMovil(data);
                return equiposResponse;
            }
        }

        const ronderoEntity = EquiposRonderosEntity.create(data);
        if (data.atributos) {
            const equiposResponse = await this.equiposApi.modifyEquipoRondero(ronderoEntity);
            if (!equiposResponse) return Result.notOk('Error en la actualización del equipo por servicio caído.');
            if (equiposResponse.isError === true) {
                const firstCause = (equiposResponse.data?.[0] as { cause?: string } | undefined)?.cause;
                if (firstCause === 'El nombre del equipo no puede ser vacío.') {
                    return Result.notOk(firstCause);
                }
                return Result.notOk('Error en la modificación de asociación del equipo, solicitar soporte.');
            }
        }

        if (data.id_segmento && data.id_segmento_antes) {
            const equiposResponse = await this.editAsociacionMovil(data);
            if (!equiposResponse)
                return Result.notOkAliado('Error en la modificación de asociación del equipo, reintentar');
            if (equiposResponse.isError === true) return equiposResponse;
        }

        return Result.ok('Equipo modificado con exito');
    }

    async createEquipoRondero(
        data: IEquiposRonderos,
    ): Promise<Response<errorsResponse[] | { message: string; retry: boolean } | null>> {
        const equipoExist = await this.equipoRepository.getTieneAsociado(data.codigo_equipo, data.terminal);
        if (equipoExist) {
            return this.asociateEquipo(data);
        }
        if (equipoExist === false) {
            const message = `El equipo ${data.codigo_equipo} ya existe y no es un equipo rondero`;
            return Result.notOk([
                {
                    field: 'codigo_equipo',
                    cause: message,
                    retry: false,
                },
            ]);
        }
        const entity = EquipoRonderoEntity.create(data);
        const equiposResponse = await this.equiposApi.createEquipo(entity);
        if (!equiposResponse)
            return Result.notOk([
                {
                    cause: 'Problemas en el servicio de registrar equipos, servicio caído',
                    retry: true,
                },
            ]);
        if (equiposResponse?.isError === true) {
            const error = JSON.stringify(equiposResponse.data);
            console.error(`error en el equipo ${data.codigo_equipo}-${data.terminal}: ${error}`);
            return Result.notOk([
                {
                    cause: `error en la creación del equipo ${data.codigo_equipo}-${data.terminal}: ${error}`,
                    retry: false,
                },
            ]);
        }
        const asociar = await this.asociateEquipo(data);
        if (asociar.isError === false) return Result.ok({ message: 'Equipo creado con éxito', retry: false });
        return asociar;
    }

    async asociateEquipo(
        data: IEquiposRonderos,
    ): Promise<Response<errorsResponse[] | { message: string; retry: boolean } | null>> {
        const asociarObject = {
            codigo_equipo: data.codigo_equipo,
            terminal: data.terminal,
            asociado: `${data.asociado}-${data.terminal}`,
            codigo_tipo_asociacion: 1,
            usuario: data.usuario,
        };
        const asociacionResponse = await this.equiposApi.asociateEquipo(asociarObject);
        if (asociacionResponse?.includes('correctamente'))
            return Result.ok({ message: asociacionResponse, retry: false });
        if (!asociacionResponse) {
            let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
            if (!data.scheduler) {
                const transaccion = TransaccionEntity.create({
                    equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    equipo_fijo: null,
                    tabla_equipos: true,
                    tabla_gtequipos: null,
                    coleccion_widgetdroop: null,
                    payload: JSON.stringify(data),
                    response: 'Fallo al asociar rondero.',
                    tiempo_respuesta: null,
                    usuario: null,
                    origen_app: 'cm-maestros-equipos-backend',
                    accion: 'ASOCIAR',
                });
                idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
                if (idAuditoriaTransaction) {
                    const erroresEntity = ErorresReplicaEntity.create({
                        id_transaccion: idAuditoriaTransaction,
                        equipo: data.codigo_equipo,
                        terminal: data.terminal,
                        empleado: data.usuario,
                        tabla: 'asociacion_equipos',
                        repositorio: 'asociacion_equipos_repository',
                        query: JSON.stringify(data),
                        error: 'Error en la actulizacion de rondero por servicio caido ',
                    });
                    this.auditoriaRepository.insertErrorReplica(erroresEntity);
                }
            }
            return Result.notOk([
                {
                    cause: 'Error en la asociación del equipo, servicio caído, reintentar',
                    retry: true,
                },
            ]);
        }
        if (asociacionResponse.includes('ya tiene una asociacion'))
            return Result.notOk([
                {
                    field: 'codigo_equipo',
                    cause: 'Código equipo en uso',
                    retry: false,
                },
            ]);
        let idAuditoriaTransaction = data.id_transaccion ? data.id_transaccion : null;
        if (!data.scheduler) {
            const transaccion = TransaccionEntity.create({
                equipo: data.codigo_equipo,
                terminal: data.terminal,
                equipo_fijo: null,
                tabla_equipos: true,
                tabla_gtequipos: null,
                coleccion_widgetdroop: null,
                payload: JSON.stringify(data),
                response: 'Fallo al asociar rondero.',
                tiempo_respuesta: null,
                usuario: null,
                origen_app: 'cm-maestros-equipos-backend',
                accion: 'ASOCIAR',
            });
            idAuditoriaTransaction = await this.auditoriaRepository.updateEquipo(transaccion);
            if (idAuditoriaTransaction) {
                const erroresEntity = ErorresReplicaEntity.create({
                    id_transaccion: idAuditoriaTransaction,
                    equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    empleado: data.usuario,
                    tabla: 'asociacion_equipos',
                    repositorio: 'asociacion_equipos_repository',
                    query: JSON.stringify(data),
                    error: 'Error en la actulizacion de rondero por servicio caido ',
                });
                this.auditoriaRepository.insertErrorReplica(erroresEntity);
            }
        }
        return Result.notOk([
            {
                cause: 'Error en la asociación del equipo, solicitar soporte',
                retry: false,
            },
        ]);
    }

    async changeEstadoEquipo(data: IEquiposEstado): Promise<Response<string | null>> {
        const codigosAsociados = await this.equipoRepository.getCodigoAsociacion();
        if (!codigosAsociados.includes(data.codigo_asociacion))
            return Result.notOk('El código de asociación no es válido');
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
            const codigosEquipos = codigosEquiposToChange.map((codigo) => codigo.split('-')[0]);
            const activate = await this.equiposApi.changeStateEquipo(
                data.terminal,
                codigosEquipos,
                data.activo,
                data.usuario ?? '',
            );
            if (activate) return Result.notOk(`Error cambiando el estado de los equipos en parametrizacion`);
            return Result.ok(
                `Estado actualizado exitosamente del equipo ${data.asociado} y sus ${equipos.length} asociados`,
            );
        }
        const activate = await this.equiposApi.changeStateEquipo(
            data.terminal,
            [data.asociado],
            data.activo,
            data.usuario ?? '',
        );
        if (activate) return Result.notOk(`Error cambiando el estado de los equipos en parametrizacion`);
        return Result.ok(`Estado actualizado exitosamente del equipo ${data.asociado}`);
    }
}
