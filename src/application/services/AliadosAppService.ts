import { injectable } from 'inversify';
import { Result, Response } from '@domain/response';
import { IAliados } from '@application/data/in';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { IAliadosDataOut } from '@application/data/out/IAliadosDataOut';

@injectable()
export class AliadosAppService {
    private aliadosApi = DEPENDENCY_CONTAINER.get(AliadosApiClient);

    async getAliado(data: IAliados): Promise<Response<IAliadosDataOut[] | [] | null>> {
        let vieneTerminal = '';
        data.terminal ? (vieneTerminal = `terminal=${data.terminal}`) : '';
        let aliado = await this.aliadosApi.getAliado(vieneTerminal);
        aliado = aliado.filter((element) => element.estado === true);
        if (aliado.length === 0) return Result.ok([]);
        aliado.forEach((element) => {
            delete element.nombre_terminal;
            delete element.fecha_creacion;
        });
        const aliadoRemodel = aliado.map((element) => {
            return {
                id: element.id_aliado,
                nombre: element.nombre,
                aliado: `${element.id_aliado}-${element.nombre}`,
                estado: element.estado,
                terminal: element.codigo_terminal,
            };
        });
        return Result.ok(aliadoRemodel);
    }
}
