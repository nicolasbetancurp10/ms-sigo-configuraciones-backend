export const GetEquipoExistenteSchema = {
    schema: {
        description: 'Endpoint para obtener información de equipo existente.',
        tags: ['equipo', 'existente'],
        querystring: {
            type: 'object',
            properties: {
                equipo: { type: 'string', example: '1' },
                terminal: { type: 'number', example: 2 },
            },
            required: ['equipo', 'terminal'],
        },
        response: {
            '200': {
                description: 'Transacción exitosa.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: { type: 'boolean', example: true },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T21:21:11.144Z' },
                    id: { type: 'string', example: '55f60583d75a07da728d5abad987650a58b68f73' },
                },
            },
            '400': {
                description: 'Transacción fallida.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'Los datos de entrada no corresponden con el esquema definido',
                    },
                    code: { type: 'string', example: 'BAD_MESSAGE' },
                    cause: { type: 'string', example: '"El campo equipo es obligatorio' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T20:17:08.528Z' },
                    statusCode: { type: 'number', example: 400 },
                    id: { type: 'string', example: '785ae876d317a05f42e1a1be07e5a65152f7b99f' },
                },
            },
            '404': {
                description: 'Recurso no encontrado',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: 'Route GET:/ms-sigo-configuraciones-backend/api/v1/Segmentos not found',
                    },
                    error: { type: 'string', example: 'Not Found' },
                    statusCode: { type: 'number', example: '404' },
                },
            },
            '500': {
                description: 'Error de servidor',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'password authentication failed for user "usersigoequipos"',
                    },
                    code: { type: 'string', example: 'UNKNOWN_ERROR' },
                    cause: { type: 'string', example: 'Default translator error' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T21:27:37.810Z' },
                    statusCode: { type: 'number', example: '500' },
                    id: { type: 'string', example: 'd08ecdd536df3069d6386772c1b5e351670cc475' },
                },
            },
        },
    },
};
