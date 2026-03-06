import { AliadoResponse } from '@infrastructure/api-client/aliados/interfaces/APIConsultaEquiposResponse';

export const aliadoErrorToString = (response: AliadoResponse | string): string =>
    typeof response === 'string' ? response : JSON.stringify(response);
