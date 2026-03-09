import { jest } from '@jest/globals';
import type { FastifyReply, FastifyRequest } from 'fastify';

const getMock = jest.fn();

const aliadosServiceMock = {
    getAliado: jest.fn() as jest.Mock,
};

const equipoServiceMock = {
    createEquipoRondero: jest.fn() as jest.Mock,
    createEquipoFijo: jest.fn() as jest.Mock,
    editEquipoFijo: jest.fn() as jest.Mock,
    createEquipoMovil: jest.fn() as jest.Mock,
    editEquipoRondero: jest.fn() as jest.Mock,
    editEquipoAliadoMovil: jest.fn() as jest.Mock,
    changeEstadoEquipo: jest.fn() as jest.Mock,
    codigoEquipoSuggested: jest.fn() as jest.Mock,
    codigoEquipoExisting: jest.fn() as jest.Mock,
};

const segmentosServiceMock = {
    getSegmentos: jest.fn() as jest.Mock,
};

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: (...args: unknown[]) => getMock(...args),
    },
}));

jest.mock('@application/services', () => {
    class AliadosAppService {}
    class EquipoService {}
    class SegmentosAppService {}

    return {
        AliadosAppService,
        EquipoService,
        SegmentosAppService,
    };
});

const buildSchemaMock = () => ({
    validate: jest.fn((data: unknown) => ({
        value: data,
        error: null,
    })),
});

jest.mock('../../../src/infrastructure/api/schemas', () => ({
    AliadosSchema: buildSchemaMock(),
    equipoRonderoSchema: buildSchemaMock(),
    editEquiposFijosSchema: buildSchemaMock(),
    equipoMovilSchema: buildSchemaMock(),
    iEquiposFijosSchema: buildSchemaMock(),
    EquipoEstadoSchema: buildSchemaMock(),
    equipoExistenteSchema: buildSchemaMock(),
    equipoSugeridoSchema: buildSchemaMock(),
    SegmentosSchema: buildSchemaMock(),
}));

jest.mock('../../../src/infrastructure/api/schemas/IEquipoRonderoSchema', () => ({
    movilModificarSchema: buildSchemaMock(),
    ronderoModificarSchema: buildSchemaMock(),
}));

import { AliadosAppService, EquipoService, SegmentosAppService } from '@application/services';

import { aliadosRouter } from '@infrastructure/api/routers/AliadosRouter';
import { equipoRonderoRoutter } from '@infrastructure/api/routers/EquipoRonderRoutter';
import {
    editEquipoFijo,
    equipoFijo,
    equipoMovil,
    equipoMovilAliado,
    equipoRondero,
} from '@infrastructure/api/routers/Equipos';
import { equiposEstadoRoutter } from '@infrastructure/api/routers/EquiposEstado';
import { equipoExistenteRoutter, equipoSugeridoRoutter } from '@infrastructure/api/routers/EquipoSugeridoRoutter';
import { segmentosRouter } from '@infrastructure/api/routers/SegmentosRouter';

import {
    AliadosSchema,
    editEquiposFijosSchema,
    EquipoEstadoSchema,
    equipoExistenteSchema,
    equipoMovilSchema,
    equipoRonderoSchema,
    equipoSugeridoSchema,
    iEquiposFijosSchema,
    SegmentosSchema,
} from '@infrastructure/api/schemas';

import { movilModificarSchema, ronderoModificarSchema } from '@infrastructure/api/schemas/IEquipoRonderoSchema';

const createReply = (): FastifyReply =>
    ({
        send: jest.fn((payload: unknown) => payload),
    } as unknown as FastifyReply);

const createRequest = (overrides?: Partial<FastifyRequest>): FastifyRequest =>
    ({
        id: 'req-123',
        body: {},
        query: {},
        params: {},
        ...overrides,
    } as FastifyRequest);

describe('Routers', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockImplementation((token: unknown) => {
            if (token === AliadosAppService) return aliadosServiceMock;
            if (token === EquipoService) return equipoServiceMock;
            if (token === SegmentosAppService) return segmentosServiceMock;
            return undefined;
        });
    });

    describe('aliadosRouter', () => {
        it('debe validar query, llamar getAliado y responder con id', async () => {
            const req = createRequest({ query: { aliado: '123' } });
            const reply = createReply();
            const serviceResponse = { ok: true, data: [{ id: 1 }] };

            aliadosServiceMock.getAliado.mockResolvedValue(serviceResponse);

            await aliadosRouter(req, reply);

            expect(getMock).toHaveBeenCalledWith(AliadosAppService);
            expect(AliadosSchema.validate).toHaveBeenCalledWith(req.query, { convert: true });
            expect(aliadosServiceMock.getAliado).toHaveBeenCalledWith(req.query);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoRonderoRoutter', () => {
        it('debe validar body, llamar createEquipoRondero y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'RON-1' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.createEquipoRondero.mockResolvedValue(serviceResponse);

            await equipoRonderoRoutter(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(equipoRonderoSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.createEquipoRondero).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoFijo', () => {
        it('debe validar body, llamar createEquipoFijo y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'FIJ-1' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.createEquipoFijo.mockResolvedValue(serviceResponse);

            await equipoFijo(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(iEquiposFijosSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.createEquipoFijo).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('editEquipoFijo', () => {
        it('debe validar body, llamar editEquipoFijo y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'FIJ-1', estado: 'A' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.editEquipoFijo.mockResolvedValue(serviceResponse);

            await editEquipoFijo(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(editEquiposFijosSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.editEquipoFijo).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoMovil', () => {
        it('debe validar body, llamar createEquipoMovil y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'MOV-1' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.createEquipoMovil.mockResolvedValue(serviceResponse);

            await equipoMovil(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(equipoMovilSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.createEquipoMovil).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoRondero', () => {
        it('debe validar body, llamar editEquipoRondero y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'RON-2' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.editEquipoRondero.mockResolvedValue(serviceResponse);

            await equipoRondero(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(ronderoModificarSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.editEquipoRondero).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoMovilAliado', () => {
        it('debe validar body, llamar editEquipoAliadoMovil y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'MOV-ALI-1' } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.editEquipoAliadoMovil.mockResolvedValue(serviceResponse);

            await equipoMovilAliado(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(movilModificarSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.editEquipoAliadoMovil).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equiposEstadoRoutter', () => {
        it('debe validar body, llamar changeEstadoEquipo y responder con id', async () => {
            const req = createRequest({ body: { codigo: 'EQ-1', estado: false } });
            const reply = createReply();
            const serviceResponse = { ok: true };

            equipoServiceMock.changeEstadoEquipo.mockResolvedValue(serviceResponse);

            await equiposEstadoRoutter(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(EquipoEstadoSchema.validate).toHaveBeenCalledWith(req.body, { convert: true });
            expect(equipoServiceMock.changeEstadoEquipo).toHaveBeenCalledWith(req.body);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoSugeridoRoutter', () => {
        it('debe validar params, llamar codigoEquipoSuggested y responder con id', async () => {
            const req = createRequest({ params: { codigo: 'AAA' } });
            const reply = createReply();
            const serviceResponse = { ok: true, data: ['AAA1'] };

            equipoServiceMock.codigoEquipoSuggested.mockResolvedValue(serviceResponse);

            await equipoSugeridoRoutter(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(equipoSugeridoSchema.validate).toHaveBeenCalledWith(req.params, { convert: true });
            expect(equipoServiceMock.codigoEquipoSuggested).toHaveBeenCalledWith(req.params);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('equipoExistenteRoutter', () => {
        it('debe validar query, llamar codigoEquipoExisting y responder con id', async () => {
            const req = createRequest({ query: { codigo: 'BBB' } });
            const reply = createReply();
            const serviceResponse = { ok: true, exists: true };

            equipoServiceMock.codigoEquipoExisting.mockResolvedValue(serviceResponse);

            await equipoExistenteRoutter(req, reply);

            expect(getMock).toHaveBeenCalledWith(EquipoService);
            expect(equipoExistenteSchema.validate).toHaveBeenCalledWith(req.query, { convert: true });
            expect(equipoServiceMock.codigoEquipoExisting).toHaveBeenCalledWith(req.query);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });

    describe('segmentosRouter', () => {
        it('debe validar query, llamar getSegmentos y responder con id', async () => {
            const req = createRequest({ query: { segmento: 'SEG-1' } });
            const reply = createReply();
            const serviceResponse = { ok: true, data: [] };

            segmentosServiceMock.getSegmentos.mockResolvedValue(serviceResponse);

            await segmentosRouter(req, reply);

            expect(getMock).toHaveBeenCalledWith(SegmentosAppService);
            expect(SegmentosSchema.validate).toHaveBeenCalledWith(req.query, { convert: true });
            expect(segmentosServiceMock.getSegmentos).toHaveBeenCalledWith(req.query);
            expect(reply.send).toHaveBeenCalledWith({
                ...serviceResponse,
                id: req.id,
            });
        });
    });
});
