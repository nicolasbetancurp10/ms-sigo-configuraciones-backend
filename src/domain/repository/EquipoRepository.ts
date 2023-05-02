export interface EquipoRepository {
    getEquipByTerminal(terminal: number): Promise<number[]>;
}
