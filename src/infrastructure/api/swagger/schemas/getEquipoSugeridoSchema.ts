export const getEquipoSugeridoSchema = {
    schema: {
        description:
            'Endpoint para obtener un equipo sugerido para un nuevo equipo con base a los codigos disponibles de la base de datos. El codigo se elige desde el codigo 1 al 999 y eligiendo el codigo disponible más bajo',
        tags: ['obtener equipo sugerido'],
        params: {
            type: 'object',
            properties: {
                inicio: { type: 'number', example: 1, description: '(Obligatorio)' },
                fin: { type: 'number', example: 999, description: '(Obligatorio)' },
                terminal: { type: 'number', example: 2, description: '(Obligatorio)' },
            },
            required: ['inicio', 'fin', 'terminal'],
        },
        response: {
            '200': {
                description: 'Operación exitosa',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: {
                        type: 'number',
                        example: 115,
                        nullable: true,
                    },
                    timestamp: { type: 'string', example: '2023-11-30T21:26:38.154Z' },
                    id: { type: 'string', example: '17f8e2cd702db9a0019fc543ebc7c2e2b5f051c1' },
                },
            },
            404: {
                description: 'Recurso no encontrado',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example:
                            'Route GET:/ms-sigo-configuraciones/api/v1/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal not found',
                    },
                    error: { type: 'string', example: 'Not Found' },
                    statusCode: { type: 'number', example: 404 },
                },
            },
            500: {
                description: 'Error de servidor',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'connect EHOSTUNREACH 192.168.2.75:5432',
                    },
                    code: { type: 'string', example: 'REPOSITORY_ERROR' },
                    cause: { type: 'string', example: 'Error desconocido' },
                    timestamp: { type: 'string', example: '2023-11-28T22:07:01.106Z' },
                    statusCode: { type: 'number', example: 500 },
                    id: { type: 'string', example: 'c357478e05aff1b9408ca36bd73770d676326234' },
                },
            },
        },
    },
};
