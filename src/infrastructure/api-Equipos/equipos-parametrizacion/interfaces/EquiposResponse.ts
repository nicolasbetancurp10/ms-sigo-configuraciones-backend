import { errorsResponse } from '@application/data/out/IEquiposMoviles';

export interface EquiposResponse {
    isError: boolean;
    data: errorsResponse[] | string;
}

export interface AsociarResponse {
    isError: boolean;
    data: string;
}
