export type ErrorLike = {
    code?: string;
    name?: string;
    message?: string;
    stack?: string;
};

export function parseError(error: unknown): ErrorLike {
    if (error instanceof Error) {
        return {
            name: error.name,
            message: error.message,
            stack: error.stack,
        };
    }

    if (typeof error === 'object' && error !== null) {
        return error as ErrorLike;
    }

    return {
        message: String(error),
    };
}
