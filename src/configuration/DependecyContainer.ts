import { Container } from 'inversify';
import { IDatabase, IMain } from 'pg-promise';
import { AliadosAppService, EquipoService, SegmentosAppService } from '@application/services';
import { AuditoriaDAO, cm, EquiposDAO, gt, GtEquiposDAO } from '@infrastructure/repositories';
import { AuditoriaRepository, EquipoRepository, GtEquiposRepository } from '@domain/repository';
import { TYPES } from '@configuration';
import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { SegmentosApiClient } from '@infrastructure/api-client/segmentos';
import { AuthTokenManagerProvider } from '@infrastructure/api-client/Auth/ConsultarAuthClient';
import { AuthTokenProvider } from '@domain/repository/AuthTokenProvider';

export const DEPENDENCY_CONTAINER = new Container();

export const createDependencyContainer = (): void => {
    DEPENDENCY_CONTAINER.bind<IDatabase<IMain>>(TYPES.Postgresql).toConstantValue(cm);
    DEPENDENCY_CONTAINER.bind<IDatabase<IMain>>(TYPES.GtPostgres).toConstantValue(gt);
    DEPENDENCY_CONTAINER.bind(EquipoService).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(AliadosAppService).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind<EquipoRepository>(TYPES.EquiposRepository).to(EquiposDAO).inSingletonScope();
    DEPENDENCY_CONTAINER.bind<GtEquiposRepository>(TYPES.GtRepository).to(GtEquiposDAO).inSingletonScope();
    DEPENDENCY_CONTAINER.bind(EquiposApiClient).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(GeoApiClient).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(EquiposConsultaApiClient).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(AliadosApiClient).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(SegmentosAppService).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind(SegmentosApiClient).toSelf().inSingletonScope();
    DEPENDENCY_CONTAINER.bind<AuditoriaRepository>(TYPES.AuditoriaRepository).to(AuditoriaDAO).inSingletonScope();
    DEPENDENCY_CONTAINER.bind<AuthTokenProvider>(TYPES.AuthTokenProvider)
        .to(AuthTokenManagerProvider)
        .inSingletonScope();
};
