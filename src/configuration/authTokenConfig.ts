import { AUTH_CLIENT_ID, AUTH_CLIENT_SECRET, ENV_CREDENTIAL } from '@util';

export type AuthConfig = {
    env: 'dev' | 'test' | 'prod';
    username: string;
    password: string;
    redisUrl?: string;
    redisKey?: string;
};

export const buildAuthConfig = (): AuthConfig => ({
    env: ENV_CREDENTIAL as 'dev' | 'test' | 'prod',
    username: AUTH_CLIENT_ID,
    password: AUTH_CLIENT_SECRET,
});
