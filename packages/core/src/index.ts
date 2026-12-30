// Porta de entrada do núcleo: os apps só usam o que for exportado aqui.
export { PasswordGenerator } from "./domain/PasswordGenerator";
export { PasswordPolicy, type CharacterType } from "./domain/PasswordPolicy";
export type { RandomSource } from "./ports/RandomSource";
export { VaultItem, type VaultItemDetails } from "./domain/VaultItem";
