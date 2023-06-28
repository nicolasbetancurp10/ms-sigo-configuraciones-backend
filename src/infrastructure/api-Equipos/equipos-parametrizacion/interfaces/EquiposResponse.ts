import { errorsResponse } from '@application/data/out/IEquiposMoviles';

export interface EquiposResponse {
    isError: boolean;
    data: errorsResponse[] | null | string;
}
