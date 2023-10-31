import { ErorresReplicaEntity } from '@domain/entities/ErroresReplicaEntity';
import { TransaccionEntity } from '@domain/entities/TransaccionEntity';

export interface AuditoriaRepository {
    updateEquipo(entity: TransaccionEntity): Promise<number | null>;
    updateResponseTimeAndTables(
        id_transaccion: number,
        response: string,
        time: number,
        tables: string,
        updated: boolean,
    ): Promise<void>;
    insertErrorReplica(entity: ErorresReplicaEntity): Promise<void>;
}
