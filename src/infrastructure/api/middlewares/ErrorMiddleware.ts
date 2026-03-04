import { FastifyError, FastifyInstance } from 'fastify';
import { ErrorCode, Exception } from '@domain/exceptions';

type Fastifyish = Partial<Pick<FastifyError, 'message' | 'code' | 'statusCode' | 'stack'>>;

const toFastifyError = (err: unknown): FastifyError => {
    if (typeof err === 'object' && err !== null && 'message' in err) {
        return err as FastifyError;
    }

    return {
        name: 'Error',
        message: String(err),
        code: 'UNKNOWN',
        statusCode: 500,
    } as FastifyError;
};

const buildErrorResponse = (error: Fastifyish, cause?: string, statusCode?: number, errorCode?: ErrorCode) => ({
    isError: true,
    message: error.message ?? 'Unexpected error',
    code: typeof error.code === 'string' ? error.code : errorCode,
    cause: cause ?? error.stack,
    timestamp: new Date(),
    statusCode: statusCode ?? (typeof error.statusCode === 'number' ? error.statusCode : 500),
});

const translateError = (error: unknown) => {
    const e = toFastifyError(error);

    if (e instanceof SyntaxError) {
        return buildErrorResponse(e, 'Syntax error in JSON', 500, ErrorCode.SYNTAX_ERROR);
    }

    if (e instanceof Exception) {
        return buildErrorResponse(e, e.cause ?? undefined);
    }

    console.error('log default translator: ', e);
    return buildErrorResponse(e, 'Default translator error', 500, ErrorCode.UNKNOWN_ERROR);
};

export const errorHandler = (application: FastifyInstance): void => {
    application.setErrorHandler((error, req, reply) => {
        const exception = translateError(error);
        reply.code(exception.statusCode).send({ ...exception, id: req.id });
    });
};
