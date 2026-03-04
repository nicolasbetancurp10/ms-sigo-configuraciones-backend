export const postEquipoFijoSchema = {
    schema: {
        description:
            'Endpoint para crear equipos fijos, la transacción se realiza por medio de un body con todos los parametros que se solicitan para crear el equipo.',
        tags: ['Crear equipo fijo'],
        body: {
            type: 'object',
            properties: {
                categoria: { type: 'number', example: 2 },
                nombre: { type: 'string', example: 'EmanuelSwagger' },
                terminal: { type: 'number', example: 2 },
                usuario_equipo: { type: 'string', example: 'danielajaramillo@coordiutil.com' },
                visualizacion_widget: { type: 'boolean', example: true },
                dane_departamento: { type: 'string', example: '5' },
                fijo_principal: { type: 'string', example: 'false' },
                correo: { type: 'string', example: 'egomez@coordinadora.com' },
                codigo_dane: { type: 'string', example: '05001000' },
                departamento: { type: 'string', example: 'Antioquia' },
                ciudad: { type: 'string', example: 'Medellín' },
                direccion: { type: 'string', example: 'Carrera 67 # 52 sur - 72' },
                especializacion: { type: 'number', example: 2 },
                telefono: { type: 'string', example: '3136640809' },
                largo: { type: 'string', example: '1' },
                ancho: { type: 'string', example: '1' },
                alto: { type: 'string', example: '1' },
                horario_detallado: {
                    type: 'object',
                    properties: {
                        Lunes: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Martes: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Miercoles: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '01:00', nullable: true },
                                            horaFin: { type: 'string', example: '02:00', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Jueves: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Viernes: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Sabado: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                        Domingo: {
                            type: 'object',
                            properties: {
                                veinticuatro_horas: { type: 'boolean', example: false },
                                abierto: { type: 'boolean', example: true },
                                horarios: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            horaInicio: { type: 'string', example: '00:15', nullable: true },
                                            horaFin: { type: 'string', example: '00:30', nullable: true },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                activo: { type: 'boolean', example: true },
                origen: { type: 'string', example: 'front' },
                codigo_droop: { type: 'string', example: '3160' },
            },
            required: [
                'categoria',
                'terminal',
                'nombre',
                'codigo_droop',
                'usuario_equipo',
                'fijo_principal',
                'correo',
                'codigo_dane',
                'departamento',
                'ciudad',
                'direccion',
                'activo',
                'largo',
                'ancho',
                'alto',
                'dane_departamento',
                'visualizacion_widget',
                'horario_detallado',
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
                            { type: 'string', example: 'Equipo guardado con exito' },
                            {
                                field: { type: 'string', example: 'codigo_droop' },
                                cause: { type: 'string', example: 'El equipo 3161 ya existe en la terminal 2' },
                            },
                            {
                                field: { type: 'string', example: 'direccion' },
                                cause: { type: 'string', example: 'dirección no georreferenciada' },
                            },
                        ],
                    },
                    timestamp: { type: 'string', example: '2023-11-30T23:14:26.351Z' },
                    id: { type: 'string', example: '7292ad9189caceec8cd608dcc42a9e31f6ae3262' },
                },
            },
            '404': {
                description: 'Recurso no encontrado',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: 'Route GET:/cm-mestros-equipos-backend/api/v1/equipoFijo not found',
                    },
                    error: { type: 'string', example: 'Not Found' },
                    statusCode: { type: 'number', example: '404' },
                },
            },
            500: {
                description: 'Error de servidor',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'connect EHOSTUNREACH 192.168.2.73:5432',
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
