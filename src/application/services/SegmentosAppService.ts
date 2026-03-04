import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { ISegmentos } from '@application/data/in';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { ISegmentosDataOut } from '@application/data/out/ISegmentosDataOut';
import { SegmentosApiClient } from '@infrastructure/api-client/segmentos';

@injectable()
export class SegmentosAppService {
    private segmentosApi = DEPENDENCY_CONTAINER.get(SegmentosApiClient);

    async getSegmentos(data: ISegmentos): Promise<Response<ISegmentosDataOut[] | [] | null>> {
        const segmentos = await this.segmentosApi.getSegmentos(`id_aliado=${data.id_aliado}`);
        if (segmentos.length === 0) return Result.ok([]);
        segmentos.forEach((element) => {
            delete element.equipos_asociados;
        });
        const segmentoRemodel = segmentos.map((element) => {
            return {
                id: element.id_segmento,
                nombre: element.nombre_segmento,
                segmento: `${element.id_segmento}-${element.nombre_segmento}`,
                estado: element.estado,
            };
        });
        return Result.ok(segmentoRemodel);
    }
}
