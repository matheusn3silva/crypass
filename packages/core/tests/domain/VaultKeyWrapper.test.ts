import { describe, expect, test } from "vitest";
import { DecryptionError, type Cipher, type EncryptedData } from "../../src/ports/Cipher";
import { VaultKey } from "../../src/domain/VaultKey";
import { VaultKeyWrapper } from "../../src/domain/VaultKeyWrapper";

// Dublê: não cifra nada, só confere se a chave e a etiqueta de abrir são as de fechar.
class FakeCipher implements Cipher {
  readonly #seals = new Map<EncryptedData, string>();

  encrypt(key: Uint8Array, plaintext: Uint8Array, associatedData: string): Promise<EncryptedData> {
    const data = { iv: new Uint8Array(12), ciphertext: new Uint8Array(plaintext) };
    this.#seals.set(data, `${key.join()}|${associatedData}`);
    return Promise.resolve(data);
  }

  decrypt(key: Uint8Array, data: EncryptedData, associatedData: string): Promise<Uint8Array> {
    if (this.#seals.get(data) !== `${key.join()}|${associatedData}`) {
      return Promise.reject(new DecryptionError());
    }
    return Promise.resolve(data.ciphertext);
  }
}

const vaultKey = new VaultKey(new Uint8Array(32).fill(7));
const oldKey = new Uint8Array(32).fill(1);
const newKey = new Uint8Array(32).fill(2);

describe("VaultKeyWrapper", () => {
  test("devolve a chave do cofre para quem tem a chave da caixinha", async () => {
    const wrapper = new VaultKeyWrapper(new FakeCipher());

    const box = await wrapper.wrap(vaultKey, oldKey, "master");

    const opened = await wrapper.unwrap(box, oldKey, "master");

    expect(opened.bytes).toEqual(vaultKey.bytes);
  });

  test("não abre com outra chave", async () => {
    const wrapper = new VaultKeyWrapper(new FakeCipher());

    const box = await wrapper.wrap(vaultKey, oldKey, "master");

    await expect(wrapper.unwrap(box, newKey, "master")).rejects.toThrow(DecryptionError);
  });

  test("não aceita uma caixinha no lugar da outra", async () => {
    const wrapper = new VaultKeyWrapper(new FakeCipher());

    const box = await wrapper.wrap(vaultKey, oldKey, "recovery");

    await expect(wrapper.unwrap(box, oldKey, "master")).rejects.toThrow(DecryptionError);
  });

  test("trocar a senha mestra mantém a mesma chave do cofre", async () => {
    const wrapper = new VaultKeyWrapper(new FakeCipher());
    const oldBox = await wrapper.wrap(vaultKey, oldKey, "master");

    const opened = await wrapper.unwrap(oldBox, oldKey, "master");
    const newBox = await wrapper.wrap(opened, newKey, "master");
    const reopened = await wrapper.unwrap(newBox, newKey, "master");

    expect(reopened.bytes).toEqual(vaultKey.bytes);
  });
});
