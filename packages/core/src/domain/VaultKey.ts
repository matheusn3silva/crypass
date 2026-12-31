import type { RandomSource } from "../ports/RandomSource";

export class VaultKey {
  static readonly LENGTH = 32;

  readonly #bytes: Uint8Array;

  constructor(bytes: Uint8Array) {
    if (bytes.length !== VaultKey.LENGTH) {
      throw new RangeError("A chave do cofre precisa ter 32 bytes.");
    }
    this.#bytes = new Uint8Array(bytes);
  }

  static generate(random: RandomSource): VaultKey {
    return new VaultKey(Uint8Array.from({ length: VaultKey.LENGTH }, () => random.nextInt(256)));
  }

  get bytes(): Uint8Array {
    return new Uint8Array(this.#bytes);
  }
}
