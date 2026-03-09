import {
    BadMessageException,
    BadMessagePubSubException,
    PostgresError,
    PubSubException,
    RepositoryException,
} from '@domain/exceptions';
import { ErrorCode, StatusCode } from '../../../src/domain/exceptions/ErrorCode';

describe('Exceptions', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('BadMessageException', () => {
        const ex = new BadMessageException('cause');

        expect(ex).toMatchObject({
            isError: true,
            message: 'Los datos de entrada no corresponden con el esquema definido',
            code: ErrorCode.BAD_MESSAGE,
            statusCode: StatusCode.BAD_REQUEST,
            cause: 'cause',
        });
    });

    it('BadMessagePubSubException', () => {
        const ex = new BadMessagePubSubException('cause');

        expect(ex).toMatchObject({
            isError: true,
            code: ErrorCode.BAD_MESSAGE,
            statusCode: StatusCode.OK,
            cause: 'cause',
        });
    });

    it('RepositoryException', () => {
        const ex = new RepositoryException();

        expect(ex).toMatchObject({
            isError: true,
            message: 'Ocurrió un error al momento de guardar la guía',
            code: ErrorCode.REPOSITORY_ERROR,
            statusCode: StatusCode.INTERNAL_ERROR,
            cause: null,
        });
    });

    it('PubSubException', () => {
        const ex = new PubSubException('mensaje', 'causa');

        expect(ex).toMatchObject({
            isError: true,
            message: 'mensaje',
            code: ErrorCode.PUBSUB_ERROR,
            statusCode: StatusCode.INTERNAL_ERROR,
            cause: 'causa',
        });
    });

    describe('PostgresError', () => {
        const cases = [
            ['P0001', 'Raise Exception', StatusCode.OK],
            ['23505', 'Intentando insertar llave única duplicada', StatusCode.OK],
            ['23514', 'Acción viola una restricción de la tabla', StatusCode.OK],
            ['23502', 'Insertando una llave nula que no puede serlo', StatusCode.OK],
            ['42883', 'llamado a funcion Inexistente', StatusCode.OK],
            ['42P01', 'llamado a tabla Inexistente', StatusCode.OK],
            ['42P02', 'llamado a parametro Inexistente', StatusCode.OK],
            ['42704', 'llamado a objeto Inexistente', StatusCode.OK],
            ['42703', 'llamado a columna Inexistente', StatusCode.OK],
            ['57014', 'Query cancelled', StatusCode.INTERNAL_ERROR],
            ['ECONNREFUSED', 'Conexión con pg rechazada', StatusCode.SERVICE_UNAVAILABLE],
        ];

        it.each(cases)('PostgresError code %s', (code, expectedCause, expectedStatus) => {
            const ex = new PostgresError(code as string, 'pg error');

            expect(ex).toMatchObject({
                isError: true,
                message: 'pg error',
                code: ErrorCode.REPOSITORY_ERROR,
                statusCode: expectedStatus,
                cause: expectedCause,
            });
        });

        it('PostgresError default case', () => {
            const ex = new PostgresError('UNKNOWN', 'pg error');

            expect(ex).toMatchObject({
                cause: 'Error desconocido',
                statusCode: StatusCode.INTERNAL_ERROR,
            });
        });
    });
});
