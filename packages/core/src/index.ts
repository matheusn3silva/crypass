// Porta de entrada do núcleo: os apps só usam o que for exportado aqui.
export { KdfParameters, type KdfCosts } from "./domain/KdfParameters";
export { PasswordGenerator } from "./domain/PasswordGenerator";
export { PasswordPolicy, type CharacterType } from "./domain/PasswordPolicy";
export { InvalidRecoveryCodeError, RecoveryCode } from "./domain/RecoveryCode";
export { Salt } from "./domain/Salt";
export { Vault } from "./domain/Vault";
export { VaultItem, type VaultItemDetails } from "./domain/VaultItem";
export { VaultKey } from "./domain/VaultKey";
export { VaultKeyWrapper, type KeyBox } from "./domain/VaultKeyWrapper";
export { DecryptionError, type Cipher, type EncryptedData } from "./ports/Cipher";
export type { KeyDeriver } from "./ports/KeyDeriver";
export type { RandomSource } from "./ports/RandomSource";
export type { RecoveryKeyDeriver } from "./ports/RecoveryKeyDeriver";
