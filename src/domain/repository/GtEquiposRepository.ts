import { IEquipoExisting } from '@application/data/in';

export interface GtEquiposRepository {
    existingEquipo(entity: IEquipoExisting): Promise<boolean>;
}
