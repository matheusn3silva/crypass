import { describe, expect, test } from "vitest";
import type { RandomSource } from "../../src/ports/RandomSource";
import { Salt } from "../../src/domain/Salt";

describe("Salt", () => {
  test("sorteia 16 bytes, cada um de 0 a 255", () => {
    const limits: number[] = [];
    const random: RandomSource = {
      nextInt: (maxExclusive) => limits.push(maxExclusive),
    };

    const salt = Salt.generate(random);

    expect([...salt.bytes]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
    expect(limits).toEqual(Array.from({ length: 16 }, () => 256));
  });

  test.each([0, 15, 17])("recusa um sal de %d bytes", (length) => {
    expect(() => new Salt(new Uint8Array(length))).toThrow(RangeError);
  });

  test("não muda quando os bytes originais mudam", () => {
    const original = new Uint8Array(16);
    const salt = new Salt(original);

    original[0] = 99;

    expect(salt.bytes[0]).toBe(0);
  });

  test("não muda quando os bytes entregues mudam", () => {
    const salt = new Salt(new Uint8Array(16));

    salt.bytes[0] = 99;

    expect(salt.bytes[0]).toBe(0);
  });
});
