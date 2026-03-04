export const parse = <T>(data: string, withError = true): T => {
    try {
        return JSON.parse(data);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        throw withError ? new Error(message as string) : data;
    }
};
