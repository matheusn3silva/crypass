import { describe, expect, test } from "vitest";
import type { RandomSource } from "../../src/ports/RandomSource";
import { PasswordGenerator } from "../../src/domain/PasswordGenerator";
import { PasswordPolicy } from "../../src/domain/PasswordPolicy";

class FixedRandom implements RandomSource {
  readonly #value: number;

  constructor(value: number) {
    this.#value = value;
  }

  nextInt(): number {
    return this.#value;
  }
}

class CountingRandom implements RandomSource {
  #next = 0;

  nextInt(maxExclusive: number): number {
    return this.#next++ % maxExclusive;
  }
}

describe("PasswordGenerator", () => {
  test("monta a senha com os caracteres sorteados", () => {
    const generator = new PasswordGenerator(new FixedRandom(3));

    expect(generator.generate(new PasswordPolicy(8, ["digits"]))).toBe("33333333");
  });

  test("usa todos os caracteres permitidos, e só eles", () => {
    const generator = new PasswordGenerator(new CountingRandom());
    const policy = new PasswordPolicy(36, ["lowercase", "digits"]);

    expect(generator.generate(policy)).toBe("abcdefghijklmnopqrstuvwxyz0123456789");
  });

  test("sorteia de novo quando falta um tipo", () => {
    const generator = new PasswordGenerator(new CountingRandom());
    const policy = new PasswordPolicy(8, ["lowercase", "digits"]);

    // As três primeiras tentativas só têm letras: abcdefgh, ijklmnop, qrstuvwx.
    expect(generator.generate(policy)).toBe("yz012345");
  });

  test("desiste se o sorteio nunca traz todos os tipos", () => {
    const generator = new PasswordGenerator(new FixedRandom(0));
    const policy = new PasswordPolicy(8, ["lowercase", "digits"]);

    expect(() => generator.generate(policy)).toThrow("todos os tipos");
  });

  test("recusa um sorteio fora do alfabeto", () => {
    const generator = new PasswordGenerator(new FixedRandom(10));

    expect(() => generator.generate(new PasswordPolicy(8, ["digits"]))).toThrow(RangeError);
  });
});
