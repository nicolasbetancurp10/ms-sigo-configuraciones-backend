import { ErorresReplicaEntity } from '@domain/entities/ErroresReplicaEntity';
import { TransaccionEntity } from '@domain/entities/TransaccionEntity';
import { IEquipoExisting } from '@application/data/in';
import { AuditoriaRepository, EquipoRepository, GtEquiposRepository } from '@domain/repository';

describe('Repository interfaces contracts', () => {
    it('AuditoriaRepository contract should be implementable', async () => {
        const repo: AuditoriaRepository = {
            updateEquipo: jest.fn<Promise<number | null>, [TransaccionEntity]>(),
            updateResponseTimeAndTables: jest.fn<Promise<void>, [number, string, number, string, boolean]>(),
            insertErrorReplica: jest.fn<Promise<void>, [ErorresReplicaEntity]>(),
        };

        await repo.updateEquipo({} as TransaccionEntity);
        await repo.updateResponseTimeAndTables(1, 'ok', 100, 'tabla', true);
        await repo.insertErrorReplica({} as ErorresReplicaEntity);

        expect(repo.updateEquipo).toHaveBeenCalled();
        expect(repo.updateResponseTimeAndTables).toHaveBeenCalledWith(1, 'ok', 100, 'tabla', true);
        expect(repo.insertErrorReplica).toHaveBeenCalled();
    });

    it('EquipoRepository contract should be implementable', async () => {
        const repo: EquipoRepository = {
            getEquipByTerminal: jest.fn().mockResolvedValue([1, 2]),
            getAsociado: jest.fn().mockResolvedValue(true),
            changeEstadoToAllRonderos: jest.fn().mockResolvedValue(undefined),
            changeEstadoEquipo: jest.fn().mockResolvedValue(undefined),
            getTieneAsociado: jest.fn().mockResolvedValue(true),
            getCodigoAsociacion: jest.fn().mockResolvedValue([10, 20]),
        };

        expect(await repo.getEquipByTerminal(1)).toEqual([1, 2]);
        expect(await repo.getAsociado('abc')).toBe(true);

        await repo.changeEstadoToAllRonderos('EQ1,EQ2', true);
        await repo.changeEstadoEquipo('EQ1', false);

        expect(await repo.getTieneAsociado('EQ1', 1)).toBe(true);
        expect(await repo.getCodigoAsociacion()).toEqual([10, 20]);
    });

    it('GtEquiposRepository contract should be implementable', async () => {
        const repo: GtEquiposRepository = {
            existingEquipo: jest.fn().mockResolvedValue(true),
        };

        const result = await repo.existingEquipo({} as IEquipoExisting);

        expect(result).toBe(true);
        expect(repo.existingEquipo).toHaveBeenCalled();
    });
});
