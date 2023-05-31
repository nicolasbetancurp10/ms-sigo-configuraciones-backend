export interface GeoResponse {
    isError: boolean;
    response: dataResponse;
    timestamp: string;
}

interface dataResponse {
    longitud: string;
    latitud: string;
    zona_postal: string;
    subzona: string;
}
