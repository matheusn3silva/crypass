import type { Cipher, EncryptedData } from "../ports/Cipher";
import { VaultKey } from "./VaultKey";

/** Quem abre a caixinha: a senha mestra ou o código de recuperação. */
export type KeyBox = "master" | "recovery";

export class VaultKeyWrapper {
  readonly #cipher: Cipher;

  constructor(cipher: Cipher) {
    this.#cipher = cipher;
  }

  /** Fecha uma cópia da chave do cofre dentro da caixinha. */
  wrap(vaultKey: VaultKey, personKey: Uint8Array, box: KeyBox): Promise<EncryptedData> {
    return this.#cipher.encrypt(personKey, vaultKey.bytes, labelFor(box));
  }

  /** Falha com `DecryptionError` se a chave não for a desta caixinha. */
  async unwrap(data: EncryptedData, personKey: Uint8Array, box: KeyBox): Promise<VaultKey> {
    return new VaultKey(await this.#cipher.decrypt(personKey, data, labelFor(box)));
  }
}

// Segunda barreira: mesmo com a chave certa, uma caixinha não passa pela outra.
function labelFor(box: KeyBox): string {
  return `crypass:v1:vault-key:${box}`;
}
