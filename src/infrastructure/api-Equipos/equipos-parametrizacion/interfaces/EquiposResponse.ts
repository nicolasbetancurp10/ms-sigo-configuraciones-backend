import { errorsResponse } from '@application/data/out/IEquiposMoviles';

export interface EquiposResponse {
    isError: boolean;
    data: errorsResponse[] | string;
}

export interface AsociarYModificarResponse {
    isError: boolean;
    data: string;
}
