import { DecryptionError } from "@crypass/core";
import { hexToBytes } from "@noble/hashes/utils.js";
import { describe, expect, test } from "vitest";
import { WebCryptoCipher } from "../src/WebCryptoCipher";

describe("WebCryptoCipher", () => {
  const cipher = new WebCryptoCipher();
  const key = new Uint8Array(32).fill(1);
  const plaintext = new TextEncoder().encode("senha-falsa-de-teste");

  test("devolve o conteúdo original ao decifrar", async () => {
    const data = await cipher.encrypt(key, plaintext, "banco");

    expect(await cipher.decrypt(key, data, "banco")).toEqual(plaintext);
  });

  test("usa outro IV a cada vez, mesmo com o mesmo conteúdo", async () => {
    const first = await cipher.encrypt(key, plaintext, "banco");
    const second = await cipher.encrypt(key, plaintext, "banco");

    expect(first.iv).toHaveLength(12);
    expect(second.iv).not.toEqual(first.iv);
    expect(second.ciphertext).not.toEqual(first.ciphertext);
  });

  test("abre o que o Node.js cifrou", async () => {
    // Calculado com crypto.createCipheriv. Se mudar, os cofres já criados deixam de abrir.
    const data = {
      iv: new Uint8Array(12).fill(2),
      ciphertext: hexToBytes(
        "74b3a7212b7aa79cbfbfdde538c2efc6c7c6a58a941438b09a65ce5c7ea1e411f7ed3970",
      ),
    };

    expect(await cipher.decrypt(key, data, "item-falso")).toEqual(plaintext);
  });

  test("recusa a chave de outro cofre", async () => {
    const data = await cipher.encrypt(key, plaintext, "banco");
    const otherKey = new Uint8Array(32).fill(9);

    await expect(cipher.decrypt(otherKey, data, "banco")).rejects.toThrow(DecryptionError);
  });

  test("recusa um conteúdo alterado", async () => {
    const data = await cipher.encrypt(key, plaintext, "banco");
    const ciphertext = data.ciphertext.map((byte, index) => (index === 0 ? byte ^ 1 : byte));

    await expect(cipher.decrypt(key, { ...data, ciphertext }, "banco")).rejects.toThrow(
      DecryptionError,
    );
  });

  test("recusa o conteúdo de outro item", async () => {
    const forum = await cipher.encrypt(key, plaintext, "forum");

    await expect(cipher.decrypt(key, forum, "banco")).rejects.toThrow(DecryptionError);
  });

  test.each([0, 16, 31, 33])("recusa uma chave de %d bytes", async (length) => {
    const wrongKey = new Uint8Array(length);
    const data = await cipher.encrypt(key, plaintext, "banco");

    await expect(cipher.encrypt(wrongKey, plaintext, "banco")).rejects.toThrow(RangeError);
    await expect(cipher.decrypt(wrongKey, data, "banco")).rejects.toThrow(RangeError);
  });
});
