import { injectable } from 'inversify';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { IDatabase, IMain } from 'pg-promise';
import { GtEquiposRepository } from '@domain/repository';
import { IEquipoExisting } from '@application/data/in';
import { PostgresError } from '@domain/exceptions';
import { parseError } from '@util';

@injectable()
export class GtEquiposDAO implements GtEquiposRepository {
    private db = DEPENDENCY_CONTAINER.get<IDatabase<IMain>>(TYPES.GtPostgres);

    public async existingEquipo(entity: IEquipoExisting): Promise<boolean> {
        try {
            const response = await this.db.one(
                'SELECT EXISTS(Select * from gt_equipos where nombre = $1 and terminal = $2)',
                [entity.equipo, entity.terminal],
            );
            return response.exists;
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
}
