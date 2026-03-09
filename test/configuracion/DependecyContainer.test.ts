import 'reflect-metadata';
import { Container } from 'inversify';
import { createDependencyContainer, DEPENDENCY_CONTAINER, TYPES } from '@configuration';

import { AliadosAppService, EquipoService, SegmentosAppService } from '@application/services';
import { AuditoriaDAO, cm, EquiposDAO, gt, GtEquiposDAO } from '@infrastructure/repositories';

import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { SegmentosApiClient } from '@infrastructure/api-client/segmentos';

describe('DependencyContainer', () => {
    beforeEach(() => {
        DEPENDENCY_CONTAINER.unbindAll();
    });

    it('debe registrar todas las dependencias correctamente', () => {
        createDependencyContainer();

        expect(DEPENDENCY_CONTAINER.get(TYPES.Postgresql)).toBe(cm);
        expect(DEPENDENCY_CONTAINER.get(TYPES.GtPostgres)).toBe(gt);

        expect(DEPENDENCY_CONTAINER.get(EquipoService)).toBeInstanceOf(EquipoService);
        expect(DEPENDENCY_CONTAINER.get(AliadosAppService)).toBeInstanceOf(AliadosAppService);
        expect(DEPENDENCY_CONTAINER.get(TYPES.EquiposRepository)).toBeInstanceOf(EquiposDAO);
        expect(DEPENDENCY_CONTAINER.get(TYPES.GtRepository)).toBeInstanceOf(GtEquiposDAO);
        expect(DEPENDENCY_CONTAINER.get(EquiposApiClient)).toBeInstanceOf(EquiposApiClient);
        expect(DEPENDENCY_CONTAINER.get(GeoApiClient)).toBeInstanceOf(GeoApiClient);
        expect(DEPENDENCY_CONTAINER.get(EquiposConsultaApiClient)).toBeInstanceOf(EquiposConsultaApiClient);
        expect(DEPENDENCY_CONTAINER.get(AliadosApiClient)).toBeInstanceOf(AliadosApiClient);
        expect(DEPENDENCY_CONTAINER.get(SegmentosAppService)).toBeInstanceOf(SegmentosAppService);
        expect(DEPENDENCY_CONTAINER.get(SegmentosApiClient)).toBeInstanceOf(SegmentosApiClient);
        expect(DEPENDENCY_CONTAINER.get(TYPES.AuditoriaRepository)).toBeInstanceOf(AuditoriaDAO);
    });

    it('debe mantener singleton scope en los servicios y clientes', () => {
        createDependencyContainer();

        expect(DEPENDENCY_CONTAINER.get(EquipoService)).toBe(DEPENDENCY_CONTAINER.get(EquipoService));
        expect(DEPENDENCY_CONTAINER.get(AliadosAppService)).toBe(DEPENDENCY_CONTAINER.get(AliadosAppService));
        expect(DEPENDENCY_CONTAINER.get(SegmentosAppService)).toBe(DEPENDENCY_CONTAINER.get(SegmentosAppService));
        expect(DEPENDENCY_CONTAINER.get(EquiposApiClient)).toBe(DEPENDENCY_CONTAINER.get(EquiposApiClient));
        expect(DEPENDENCY_CONTAINER.get(GeoApiClient)).toBe(DEPENDENCY_CONTAINER.get(GeoApiClient));
        expect(DEPENDENCY_CONTAINER.get(EquiposConsultaApiClient)).toBe(
            DEPENDENCY_CONTAINER.get(EquiposConsultaApiClient),
        );
        expect(DEPENDENCY_CONTAINER.get(AliadosApiClient)).toBe(DEPENDENCY_CONTAINER.get(AliadosApiClient));
        expect(DEPENDENCY_CONTAINER.get(SegmentosApiClient)).toBe(DEPENDENCY_CONTAINER.get(SegmentosApiClient));
        expect(DEPENDENCY_CONTAINER.get(TYPES.EquiposRepository)).toBe(
            DEPENDENCY_CONTAINER.get(TYPES.EquiposRepository),
        );
        expect(DEPENDENCY_CONTAINER.get(TYPES.GtRepository)).toBe(DEPENDENCY_CONTAINER.get(TYPES.GtRepository));
        expect(DEPENDENCY_CONTAINER.get(TYPES.AuditoriaRepository)).toBe(
            DEPENDENCY_CONTAINER.get(TYPES.AuditoriaRepository),
        );
    });

    it('debe usar la misma instancia exportada del contenedor', () => {
        expect(DEPENDENCY_CONTAINER).toBeInstanceOf(Container);
    });
});
