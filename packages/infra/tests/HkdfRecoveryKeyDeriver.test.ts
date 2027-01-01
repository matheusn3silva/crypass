import { RecoveryCode } from "@crypass/core";
import { bytesToHex } from "@noble/hashes/utils.js";
import { describe, expect, test } from "vitest";
import { HkdfRecoveryKeyDeriver } from "../src/HkdfRecoveryKeyDeriver";

describe("HkdfRecoveryKeyDeriver", () => {
  const deriver = new HkdfRecoveryKeyDeriver();
  const written = "0123-4567-89AB-CDEF-GHJK-MNPQ-RSTV-WXYZ-GA42";

  test("dá a mesma chave que o HKDF do Node.js", async () => {
    const key = await deriver.derive(RecoveryCode.parse(written));

    // Calculado com crypto.hkdfSync. Se mudar, os códigos já anotados deixam de abrir.
    expect(bytesToHex(key)).toBe(
      "af9c51b8af04b4fbee54820f231145cf81fa8f02847af0e48ffadea100e9d452",
    );
  });

  test("dá a mesma chave com o código digitado de outro jeito", async () => {
    const key = await deriver.derive(RecoveryCode.parse(written));
    const sameKey = await deriver.derive(RecoveryCode.parse("oi23 4567 89ab cdef ghjk mnpq rstv wxyz ga42"));

    expect(sameKey).toEqual(key);
  });

  test("dá outra chave para outro código", async () => {
    const other = RecoveryCode.generate({ nextInt: () => 7 });

    expect(await deriver.derive(other)).not.toEqual(await deriver.derive(RecoveryCode.parse(written)));
  });
});
