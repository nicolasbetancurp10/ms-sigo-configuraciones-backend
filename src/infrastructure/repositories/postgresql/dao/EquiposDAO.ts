import { injectable } from 'inversify';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { IDatabase, IMain } from 'pg-promise';
import { EquipoRepository } from '@domain/repository';
import { PostgresError } from '@domain/exceptions';
import { parseError } from '@util';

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
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }

    public async getAsociado(asociado: string): Promise<boolean> {
        try {
            const query = `SELECT nombre from equipos where id_equipo = $1`;
            const response = await this.db.manyOrNone(query, [asociado]);
            return response.length > 0 ? true : false;
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
    public async changeEstadoToAllRonderos(codigos_equipo: string, activo: boolean): Promise<void> {
        try {
            const items = codigos_equipo
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);

            if (items.length === 0) return;

            const placeholders = items.map((_, i) => `$${i + 2}`).join(', ');
            const query = `UPDATE equipos SET activo = $1 WHERE id_equipo IN (${placeholders})`;

            const params = [activo, ...items];

            await this.db.query(query, params);
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
    public async changeEstadoEquipo(codigo_equipo: string, activo: boolean): Promise<void> {
        try {
            const query = `UPDATE equipos SET activo = $1 WHERE id_equipo = $2`;
            await this.db.query(query, [activo, codigo_equipo]);
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
    public async getCodigoAsociacion(): Promise<number[]> {
        try {
            const query = `SELECT codigo_asociacion from asociaciones`;
            const response = await this.db.query<{ codigo_asociacion: number }[]>(query);
            return response.map((e) => e.codigo_asociacion);
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
    public async getTieneAsociado(codigo_equipo: string, terminal: number): Promise<boolean | null> {
        try {
            const query = `SELECT tiene_asociado from equipos WHERE id_equipo = $1 `;

            const response: { tiene_asociado: boolean } | null = await this.db.oneOrNone(query, [
                `${codigo_equipo}-${terminal}`,
            ]);
            return response ? response.tiene_asociado : null;
        } catch (error: unknown) {
            const { code, message } = parseError(error);
            console.error(`Error en getAsociado, ${message}`);
            throw new PostgresError(code ?? '', message ?? '');
        }
    }
}
