import type { RandomSource } from "../ports/RandomSource";

export class Salt {
  static readonly LENGTH = 16;

  readonly #bytes: Uint8Array;

  constructor(bytes: Uint8Array) {
    if (bytes.length !== Salt.LENGTH) {
      throw new RangeError("O sal precisa ter 16 bytes.");
    }
    this.#bytes = new Uint8Array(bytes);
  }

  static generate(random: RandomSource): Salt {
    return new Salt(Uint8Array.from({ length: Salt.LENGTH }, () => random.nextInt(256)));
  }

  // Object.freeze não funciona em Uint8Array, então quem pede recebe uma cópia.
  get bytes(): Uint8Array {
    return new Uint8Array(this.#bytes);
  }
}
