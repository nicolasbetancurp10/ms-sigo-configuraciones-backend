export const PutCambiarEstadoSchema = {
    schema: {
        description: 'Endpoint para cambiar el estado de los equipos.',
        tags: ['cambiar estado'],
        body: {
            type: 'object',
            properties: {
                asociado: { type: 'string', example: '2' },
                terminal: { type: 'number', example: 2 },
                rondero: { type: 'boolean', example: true },
                codigo_asociacion: { type: 'number', example: 0 },
                activo: { type: 'boolean', example: true },
                usuario: { type: 'string', example: 'sgarcia' },
            },
            required: ['asociado', 'terminal', 'rondero', 'codigo_asociacion', 'activo', 'usuario'],
        },
        response: {
            '200': {
                description: 'Transacción éxitosa.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: { type: 'string', example: 'Estado actualizado exitosamente del equipo 2 y sus 0 asociados' },
                    timestamp: { type: 'string', example: '2023-11-30T22:39:50.618Z' },
                    id: { type: 'string', example: '5b03f98c394abe760e959d227f3353451bfcd69e' },
                },
            },
            '400': {
                description: 'Transacción fallida.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    message: {
                        type: 'string',
                        example: 'Los datos de entrada no corresponden con el esquema definido.',
                    },
                    code: { type: 'string', example: 'BAD_MESSAGE' },
                    cause: { type: 'string', example: 'El campo asociado no es string' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T22:41:32.644Z' },
                    statusCode: { type: 'number', example: 400 },
                    id: { type: 'string', example: '6a49ab7fda7cfcb32736045ccac423c02ce46d7f' },
                },
            },
            '404': {
                description: 'Recurso no encontrado.',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: 'Route PUT:/ms-sigo-configuraciones-backend/api/v1/cambiar-estado not found',
                    },
                    error: { type: 'string', example: 'Not Found' },
                },
            },
            '500': {
                description: 'Error de servidor.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'mensaje indefinido.',
                    },
                    code: { type: 'string', example: 'UNKNOWN_ERROR' },
                    cause: { type: 'string', example: 'Default translator error' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T21:32:57.792Z' },
                    statusCode: { type: 'number', example: '500' },
                    id: { type: 'string', example: '28bf1453ed17da13068bc54bb1ee2d74abff3da2' },
                },
            },
        },
    },
};
