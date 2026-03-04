import { injectable } from 'inversify';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { IDatabase, IMain } from 'pg-promise';
import { TransaccionEntity } from '@domain/entities/TransaccionEntity';
import { AuditoriaRepository } from '@domain/repository';
import { ErorresReplicaEntity } from '@domain/entities/ErroresReplicaEntity';

@injectable()
export class AuditoriaDAO implements AuditoriaRepository {
    private db = DEPENDENCY_CONTAINER.get<IDatabase<IMain>>(TYPES.Postgresql);

    public async updateEquipo(entity: TransaccionEntity): Promise<number | null> {
        try {
            const idTransaccion = await this.db.oneOrNone(
                `INSERT INTO auditoria.transaccion
            (equipo, terminal, equipo_fijo, tabla_equipos, tabla_gtequipos, coleccion_widgetdroop, payload, response, tiempo_respuesta, usuario, origen_app, accion)
            VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING id_transaccion;
            `,
                [
                    entity.equipo,
                    entity.terminal,
                    entity.equipo_fijo,
                    entity.tabla_equipos,
                    entity.tabla_gtequipos,
                    entity.coleccion_widgetdroop,
                    entity.payload,
                    entity.response,
                    entity.tiempo_respuesta,
                    entity.usuario,
                    entity.origen_app,
                    entity.accion,
                ],
            );
            return idTransaccion.id_transaccion;
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    // eslint-disable-next-line max-params
    public async updateResponseTimeAndTables(
        id_transaccion: number,
        response: string,
        time: number,
        table: string,
        updated: boolean,
    ): Promise<void> {
        try {
            await this.db.query(
                `UPDATE auditoria.transaccion SET response = $1, tiempo_respuesta = $2, ${table} = ${updated} WHERE id_transaccion = $3`,
                [response, time, id_transaccion],
            );
        } catch (error) {
            throw new Error('Error en updateResponseTimeAndTables' + error);
        }
    }
    public async insertErrorReplica(entity: ErorresReplicaEntity): Promise<void> {
        try {
            await this.db.query(
                `INSERT INTO auditoria.errores_replica
                (id_transaccion, equipo, terminal, empleado, tabla, repositorio, query, error)
                VALUES($1, $2, $3, $4, $5, $6, $7, $8);
                `,
                [
                    entity.id_transaccion,
                    entity.equipo,
                    entity.terminal,
                    entity.empleado,
                    entity.tabla,
                    entity.repositorio,
                    entity.query,
                    entity.error,
                ],
            );
        } catch (error) {
            throw new Error('Error en updateResponseTimeAndTables' + error);
        }
    }
}
