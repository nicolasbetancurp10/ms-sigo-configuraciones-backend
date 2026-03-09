describe('domain/interfaces index', () => {
    it('debe cargar el módulo', async () => {
        const module = await import('@domain/interfaces');
        expect(module).toBeDefined();
    });
});
