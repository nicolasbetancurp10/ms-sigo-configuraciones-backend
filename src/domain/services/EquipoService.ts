export const findFirstCodigoEquipo = (codigos_equipos: number[], maximo: number, minimo: number): number | null => {
    const numerosPresentes = new Set(codigos_equipos);
    let numeroDisponible = null;

    for (minimo; minimo <= maximo; minimo++) {
        if (!numerosPresentes.has(+minimo)) {
            numeroDisponible = minimo;
            break;
        }
    }
    return numeroDisponible;
};

export const filterRange = (codigos_equipos: number[], inicio: number, fin: number): number[] => {
    return codigos_equipos.filter((valor) => valor >= inicio && valor <= fin);
};
