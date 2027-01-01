import { afterEach, describe, expect, test, vi } from "vitest";
import { WebCryptoRandomSource } from "../src/WebCryptoRandomSource";

const HIGHEST = 2 ** 32 - 1;

function forceDraws(values: number[]): void {
  vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => {
    if (array instanceof Uint32Array) {
      array[0] = values.shift() ?? 0;
    }
    return array;
  });
}

describe("WebCryptoRandomSource", () => {
  const source = new WebCryptoRandomSource();

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("sorteia todas as posições, sem sair do limite", () => {
    const positions = new Set(Array.from({ length: 1000 }, () => source.nextInt(10)));

    expect([...positions].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  // 2 ** 32 dividido por 76 deixa resto 44: os 44 valores mais altos sobram.
  test("aceita o último valor do último grupo completo", () => {
    forceDraws([HIGHEST - 44]);

    expect(source.nextInt(76)).toBe(75);
  });

  test("descarta o que sobra e sorteia de novo", () => {
    forceDraws([HIGHEST - 43, HIGHEST, 80]);

    expect(source.nextInt(76)).toBe(4);
  });

  test("não descarta nada quando a divisão é exata", () => {
    forceDraws([HIGHEST]);

    expect(source.nextInt(2)).toBe(1);
  });

  test("desiste se todos os sorteios forem descartados", () => {
    forceDraws(Array.from({ length: 100 }, () => HIGHEST));

    expect(() => source.nextInt(76)).toThrow("O sorteio seguro falhou.");
  });

  test.each([0, -1, 1.5, NaN, 2 ** 32 + 1])("recusa o limite %d", (limit) => {
    expect(() => source.nextInt(limit)).toThrow(RangeError);
  });
});
