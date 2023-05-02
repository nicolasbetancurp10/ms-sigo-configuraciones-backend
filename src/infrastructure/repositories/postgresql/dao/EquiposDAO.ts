import { injectable } from 'inversify';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { IDatabase, IMain } from 'pg-promise';
import { EquipoRepository } from '@domain/repository';
import { PostgresError } from '@domain/exceptions';

@injectable()
export class EquiposDAO implements EquipoRepository {
    private db = DEPENDENCY_CONTAINER.get<IDatabase<IMain>>(TYPES.Postgresql);

    public async getEquipByTerminal(terminal: number): Promise<number[]> {
        try {
            const query = `SELECT e.codigo_equipo
            FROM equipos e
            WHERE e.codigo_equipo  ~ '^[0-9]+$' and terminal = $1
            ORDER BY regexp_replace(e.codigo_equipo , '[^0-9]', '', 'g')::numeric;`;
            const response = await this.db.manyOrNone(query, [terminal]);
            return response.map((e) => +e.codigo_equipo.trim());
        } catch ({ code, name, message, stack }) {
            throw new PostgresError(code as string, message as string);
        }
    }
}
