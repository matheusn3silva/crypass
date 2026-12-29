import type { RandomSource } from "@crypass/core";

const RANGE = 2 ** 32;
const MAX_ATTEMPTS = 100;

export class WebCryptoRandomSource implements RandomSource {
  nextInt(maxExclusive: number): number {
    if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > RANGE) {
      throw new RangeError("Limite de sorteio inválido.");
    }

    // Acima deste ponto sobra um grupo incompleto, que favoreceria os primeiros números.
    const fairLimit = RANGE - (RANGE % maxExclusive);

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const [value] = crypto.getRandomValues(new Uint32Array(1));
      if (value !== undefined && value < fairLimit) {
        return value % maxExclusive;
      }
    }
    throw new Error("O sorteio seguro falhou.");
  }
}
