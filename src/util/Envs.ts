export const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'development';

export const GCP_PROJECT = process.env.GCP_PROJECT;

export const getURI = (): string => (process.env.URI ? `/${process.env.URI}` : '');

export const HOST = process.env.HOST || 'localhost';

export const URL_EQUIPOS = process.env.URL_EQUIPOS;

export const URL_EQUIPOS_CONSULTA = process.env.URL_EQUIPOS_CONSULTA;

export const URL_ALIADOS_CONSULTA = process.env.URL_ALIADOS_CONSULTA;

export const GEO_REFERENCIACION = process.env.GEO_REFERENCIACION;

export const URL_SEGMENTOS_CONSULTA = process.env.URL_SEGMENTOS_CONSULTA;

export const URL_ALIADOS_ASOCIAR = process.env.URL_ALIADOS_ASOCIAR;

export const URL_ALIADOS_ASOCIACION_CAMBIO = process.env.URL_ALIADOS_ASOCIACION_CAMBIO;

export const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX) || 250;

export const RATE_LIMIT_TIME_WINDOW = Number(process.env.RATE_LIMIT_TIME_WINDOW) || 60000;

export const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID ?? '';

export const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET ?? '';

export const ENV_CREDENTIAL = process.env.ENV_CREDENTIAL ?? '';
