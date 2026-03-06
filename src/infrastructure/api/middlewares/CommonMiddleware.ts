import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import formbody from '@fastify/formbody';
import { validatePubSub } from '@infrastructure/api';
import { env } from 'process';
import { obtenerValidadorCors } from '@util';

export const middlewares = (app: FastifyInstance): void => {
    const allowedOrigins = env?.ALLOWED_ORIGINS ?? '';

    app.register(cors, {
        origin: (origin, callback) => {
            obtenerValidadorCors(allowedOrigins)(origin, (err, allow) => {
                if (typeof allow === 'string') {
                    callback(err, allow === 'true');
                } else {
                    callback(err, allow);
                }
            });
        },
    });

    app.register(formbody);

    app.register(helmet, {
        referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", 'data:', 'validator.swagger.io'],
                scriptSrc: ["'self'", "'unsafe-inline'", 'https:'],
                upgradeInsecureRequests: [],
            },
        },
        hsts: {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
        },
    });

    app.addHook('onSend', async (req: FastifyRequest, reply: FastifyReply, payload: unknown) => {
        reply.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');

        const { id, method, url, headers, params, query, body } = req as FastifyRequest & {
            body?: Record<string, unknown>;
        };

        const b = (body ?? {}) as Record<string, unknown>;

        const pubsubData =
            typeof b === 'object' && b !== null ? (b as { message?: { data?: string } }).message?.data ?? null : null;

        const isPubSub = validatePubSub(body, pubsubData);

        console.log(
            JSON.stringify(
                {
                    application: process.env.APP_NAME ?? 'APP_NAME NOT FOUND',
                    id,
                    method,
                    url,
                    request: {
                        headers,
                        body: body ?? {},
                        buffer: isPubSub ?? {},
                        messageId: isPubSub ? isPubSub.message.messageId : null,
                        params,
                        query,
                    },
                    response: {
                        statusCode: reply.statusCode,
                        payload,
                    },
                },
                null,
                2,
            ),
        );

        return payload;
    });
};
