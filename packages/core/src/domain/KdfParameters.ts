export interface KdfCosts {
  readonly memoryKiB: number;
  readonly passes: number;
  readonly parallelism: number;
}

// Mínimo da OWASP para o Argon2id.
const MINIMUM: KdfCosts = { memoryKiB: 19 * 1024, passes: 2, parallelism: 1 };

export class KdfParameters {
  static readonly DEFAULT = new KdfParameters({
    memoryKiB: 64 * 1024,
    passes: 3,
    parallelism: 4,
  });

  readonly #costs: KdfCosts;

  constructor(costs: KdfCosts) {
    // Estes números voltam do servidor: sem o mínimo, ele poderia enfraquecer a chave.
    if (
      !isIntegerFrom(MINIMUM.memoryKiB, costs.memoryKiB) ||
      !isIntegerFrom(MINIMUM.passes, costs.passes) ||
      !isIntegerFrom(MINIMUM.parallelism, costs.parallelism)
    ) {
      throw new RangeError("Parâmetros abaixo do mínimo seguro.");
    }

    this.#costs = Object.freeze({ ...costs });
  }

  get costs(): KdfCosts {
    return this.#costs;
  }
}

function isIntegerFrom(minimum: number, value: number): boolean {
  return Number.isInteger(value) && value >= minimum;
}
