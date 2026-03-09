jest.mock('dotenv', () => ({
    config: jest.fn(),
}));

jest.mock('module-alias/register', () => ({}));

const listenMock = jest.fn();
const closeMock = jest.fn();
const createDependencyContainerMock = jest.fn();

jest.mock('../../../src/infrastructure/api/Application', () => ({
    application: {
        listen: listenMock,
        close: closeMock,
    },
}));

jest.mock('@configuration', () => ({
    createDependencyContainer: createDependencyContainerMock,
}));

describe('Server', () => {
    beforeEach(() => {
        jest.resetModules();
        jest.clearAllMocks();
        delete process.env.PORT;
    });

    it('debe iniciar el servidor correctamente', async () => {
        listenMock.mockResolvedValueOnce(undefined);
        process.env.PORT = '3000';

        const module = await import('../../../src/infrastructure/api/Server');
        await module.default;

        expect(listenMock).toHaveBeenCalledWith({
            port: 3000,
            host: '0.0.0.0',
        });
        expect(createDependencyContainerMock).toHaveBeenCalledTimes(1);
        expect(closeMock).not.toHaveBeenCalled();
    });

    it('debe manejar error al iniciar servidor', async () => {
        const error = new Error('fail');
        listenMock.mockRejectedValueOnce(error);

        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

        const module = await import('../../../src/infrastructure/api/Server');
        await module.default;

        expect(consoleSpy).toHaveBeenCalledWith(error);
        expect(closeMock).toHaveBeenCalledTimes(1);
        expect(createDependencyContainerMock).not.toHaveBeenCalled();

        consoleSpy.mockRestore();
    });
});
