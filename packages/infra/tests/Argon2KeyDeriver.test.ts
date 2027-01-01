import { KdfParameters, Salt } from "@crypass/core";
import { bytesToHex } from "@noble/hashes/utils.js";
import { describe, expect, test } from "vitest";
import { Argon2KeyDeriver } from "../src/Argon2KeyDeriver";

const FAKE_PASSWORD = "senha-falsa-de-teste";

describe("Argon2KeyDeriver", () => {
  const deriver = new Argon2KeyDeriver();
  const salt = new Salt(new Uint8Array(16).fill(1));
  // O custo mínimo deixa rápidos os testes que não dependem do custo.
  const cheapest = new KdfParameters({ memoryKiB: 19_456, passes: 2, parallelism: 1 });

  // Com 64 MiB a conta é lenta de propósito, e o servidor de testes pode estar ocupado.
  test("dá a mesma chave que o Argon2id do Node.js", { timeout: 20_000 }, async () => {
    const key = await deriver.derive(FAKE_PASSWORD, salt, KdfParameters.DEFAULT);

    // Calculado com crypto.argon2Sync. Se mudar, os cofres já criados deixam de abrir.
    expect(bytesToHex(key)).toBe(
      "d73ec415cdbd3152ebd927a08e5821fd038f87a432adad7b499d17480404cfdd",
    );
  });

  test("dá outra chave quando o sal muda", async () => {
    const otherSalt = new Salt(new Uint8Array(16).fill(2));

    const key = await deriver.derive(FAKE_PASSWORD, salt, cheapest);
    const otherKey = await deriver.derive(FAKE_PASSWORD, otherSalt, cheapest);

    expect(otherKey).not.toEqual(key);
  });

  test("dá a mesma chave para as duas formas de escrever um acento", async () => {
    const oneCode = await deriver.derive("caf\u00e9-falso", salt, cheapest);
    const twoCodes = await deriver.derive("cafe\u0301-falso", salt, cheapest);

    expect(twoCodes).toEqual(oneCode);
  });
});
