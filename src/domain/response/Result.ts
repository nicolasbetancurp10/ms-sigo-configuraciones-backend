import { Exception } from '@domain/exceptions';

export interface Response<T> {
    isError: boolean;
    data: T;
    retry?: boolean;
    timestamp: Date;
}

export class Result {
    static ok<T>(data?: T): Response<T | null> {
        return {
            isError: false,
            data: data || null,
            timestamp: new Date(),
        };
    }

    static okBoolean<T>(data: T): Response<T> {
        return {
            isError: false,
            data: data,
            timestamp: new Date(),
        };
    }

    static notOk<T>(data: T): Response<T | null> {
        return {
            isError: true,
            data: data || null,
            timestamp: new Date(),
        };
    }

    static notOkAliado<T>(data: T): Response<T | null> {
        return {
            isError: true,
            data: data || null,
            retry: true,
            timestamp: new Date(),
        };
    }

    static failure<E = Exception>(exception: E): E {
        throw exception;
    }
}
