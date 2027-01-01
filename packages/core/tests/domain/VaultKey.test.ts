import { describe, expect, test } from "vitest";
import type { RandomSource } from "../../src/ports/RandomSource";
import { VaultKey } from "../../src/domain/VaultKey";

describe("VaultKey", () => {
  test("sorteia 32 bytes, cada um de 0 a 255", () => {
    const limits: number[] = [];
    const random: RandomSource = {
      nextInt: (maxExclusive) => limits.push(maxExclusive),
    };

    const key = VaultKey.generate(random);

    expect([...key.bytes]).toEqual(Array.from({ length: 32 }, (_, index) => index + 1));
    expect(limits).toEqual(Array.from({ length: 32 }, () => 256));
  });

  test.each([0, 16, 31, 33])("recusa uma chave de %d bytes", (length) => {
    expect(() => new VaultKey(new Uint8Array(length))).toThrow(RangeError);
  });

  test("não muda quando os bytes de fora mudam", () => {
    const original = new Uint8Array(32);
    const key = new VaultKey(original);

    original[0] = 99;
    key.bytes[0] = 99;

    expect(key.bytes[0]).toBe(0);
  });

  test("não aparece quando o objeto vira JSON", () => {
    expect(JSON.stringify(new VaultKey(new Uint8Array(32).fill(7)))).toBe("{}");
  });
});
