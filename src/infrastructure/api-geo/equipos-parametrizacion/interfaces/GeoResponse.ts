export interface IGeoResponse {
    data: IGeoResponseData;
    message: string;
    code: string;
    status: string;
    isError: boolean;
}

export interface IGeoResponseData {
    latitud: string;
    longitud: string;
    subzona: string;
    confiabilidad: string;
}
