import { describe, expect, test } from "vitest";
import { KdfParameters } from "../../src/domain/KdfParameters";

const MINIMUM = { memoryKiB: 19_456, passes: 2, parallelism: 1 };

describe("KdfParameters", () => {
  test("usa 64 MiB, 3 passagens e paralelismo 4 por padrão", () => {
    expect(KdfParameters.DEFAULT.costs).toEqual({
      memoryKiB: 65_536,
      passes: 3,
      parallelism: 4,
    });
  });

  test("aceita exatamente o mínimo", () => {
    expect(new KdfParameters(MINIMUM).costs).toEqual(MINIMUM);
  });

  test.each([
    { memoryKiB: 19_455 },
    { passes: 1 },
    { parallelism: 0 },
    { passes: 2.5 },
    { memoryKiB: NaN },
  ])("recusa %o", (change) => {
    expect(() => new KdfParameters({ ...MINIMUM, ...change })).toThrow(RangeError);
  });

  test("não muda quando os dados originais mudam", () => {
    const costs = { ...MINIMUM };
    const parameters = new KdfParameters(costs);

    costs.passes = 1;

    expect(parameters.costs.passes).toBe(2);
  });
});
