export const esOrigenPermitido = (origin: string, allowedOrigins: string): boolean => {
    if (!origin) return false;

    const origenesPermitidos = allowedOrigins
        .split(',')
        .map((o) => o.trim())
        .filter((o) => o.length > 0);

    return origenesPermitidos.includes(origin);
};

export const obtenerValidadorCors = (allowedOrigins: string) => {
    return (origin: string | undefined, cb: (err: Error | null, allow: boolean | string) => void) => {
        if (!origin) {
            cb(null, true);
            return;
        }

        const permitidos = allowedOrigins
            .split(',')
            .map((o) => o.trim())
            .filter((o) => o.length > 0);

        cb(null, permitidos.includes(origin) ? origin : false);
    };
};
