export const PostEquipoMovilSchema = {
    schema: {
        description: 'Endpoint para crear los equipos moviles',
        tags: ['Crear equipo móvil'],
        body: {
            type: 'object',
            properties: {
                nombre: { type: 'string', example: 'Prueba Equipo' },
                codigo_equipo: { type: 'string', example: '240' },
                usuario: { type: 'string', example: 'User1' },
                id_categoria: { type: 'number', example: 1 },
                terminal: { type: 'number', example: 2 },
                id_atributos: {
                    type: 'array',
                    example: ['1-1', '2-2', '4-1', '3-1', '5-0'],
                },
                activo: { type: 'boolean', example: true },
                origen: { type: 'string', example: 'origen' },
                aliado: { type: 'boolean', example: false },
                retry: { type: 'boolean', example: false },
                id_segmento: { type: 'string', example: 'a' },
                especializacion: { type: 'number', example: 4 },
            },
            required: [
                'nombre',
                'codigo_equipo',
                'usuario',
                'id_categoria',
                'terminal',
                'id_atributos',
                'activo',
                'origen',
            ],
        },
        response: {
            '200': {
                description: 'Transacción exitosa',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: {
                        oneOf: [
                            {
                                type: 'string',
                                example: 'Equipo creado con exito',
                            },
                            {
                                field: { type: 'string', example: 'codigo_equipo' },
                                cause: { type: 'string', example: 'El equipo 1 ya existe en la terminal 29' },
                            },
                        ],
                    },
                    timestamp: { type: 'string', example: '2021-08-25T20:41:25.008Z' },
                    id: { type: 'string', example: '8e6de25ccccd83b689e2bd0bb6f551cc5baa20ba' },
                },
            },
            '400': {
                description: 'Transacción fallida',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'Los datos de entrada no corresponden con el esquema definido',
                    },
                    code: { type: 'string', example: 'BAD_MESSAGE' },
                    cause: { type: 'string', example: 'El campo usuario No puede estar vacío' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-03-22T21:00:00.000Z' },
                    statusCode: { type: 'number', example: 400 },
                    id: { type: 'string', example: '3630e2ec94581ea7c0ea21dce2ff72d24c698745' },
                },
            },
            '404': {
                description: 'Recurso no encontrado',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: 'Route GET:/ms-sigo-configuraciones-backend/api/v1/equipoMovil not found',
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
                        example: 'Error al consultar codigo droopError: getaddrinfo ENOTFOUND dbcmtest.loc',
                    },
                    code: { type: 'string', example: 'UNKNOWN_ERROR' },
                    cause: { type: 'string', example: 'Default translator error' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-03-22T20:52:41.413Z' },
                    statusCode: { type: 'number', example: '500' },
                    id: { type: 'string', example: '9085d074fd57bb27361465acffa3f4f6f439af7b' },
                },
            },
        },
    },
};
