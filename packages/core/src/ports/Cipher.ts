export interface EncryptedData {
  /** Não é segredo: viaja junto do texto cifrado, porque abrir exige o mesmo IV. */
  readonly iv: Uint8Array;
  readonly ciphertext: Uint8Array;
}

export class DecryptionError extends Error {
  override readonly name = "DecryptionError";

  constructor() {
    super("Chave errada ou conteúdo alterado.");
  }
}

export interface Cipher {
  /**
   * Cifra e lacra com uma chave de 32 bytes e um IV sorteado a cada chamada.
   * `associatedData` não é cifrado, mas entra no lacre: abrir exige o mesmo texto.
   */
  encrypt(key: Uint8Array, plaintext: Uint8Array, associatedData: string): Promise<EncryptedData>;

  /**
   * Falha com `DecryptionError` se a chave, o conteúdo ou o `associatedData` não conferem.
   * Nunca devolve um conteúdo duvidoso.
   */
  decrypt(key: Uint8Array, data: EncryptedData, associatedData: string): Promise<Uint8Array>;
}
