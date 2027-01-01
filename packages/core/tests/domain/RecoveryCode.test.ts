import { describe, expect, test } from "vitest";
import type { RandomSource } from "../../src/ports/RandomSource";
import { InvalidRecoveryCodeError, RecoveryCode } from "../../src/domain/RecoveryCode";

// Dublê: devolve os números da lista, na ordem, e anota o limite de cada sorteio.
class ScriptedRandom implements RandomSource {
  readonly limits: number[] = [];
  readonly #values: readonly number[];

  constructor(values: readonly number[]) {
    this.#values = values;
  }

  nextInt(maxExclusive: number): number {
    return this.#values[this.limits.push(maxExclusive) - 1] ?? 0;
  }
}

const written = "0123-4567-89AB-CDEF-GHJK-MNPQ-RSTV-WXYZ-GA42";
const inOrder = Array.from({ length: 32 }, (_, index) => index);

describe("RecoveryCode", () => {
  test("sorteia 32 caracteres, cada um entre 32 opções", () => {
    const random = new ScriptedRandom(inOrder);

    RecoveryCode.generate(random);

    expect(random.limits).toEqual(Array.from({ length: 32 }, () => 32));
  });

  test("mostra 9 grupos de 4, com a conferência no fim", () => {
    const code = RecoveryCode.generate(new ScriptedRandom(inOrder));

    // O GA42 veio de uma conta feita à parte, com o número inteiro de 160 bits.
    expect(code.format()).toBe(written);
  });

  test("muda a conferência quando um caractere muda", () => {
    const right = RecoveryCode.generate(new ScriptedRandom(inOrder)).format();
    const wrong = RecoveryCode.generate(new ScriptedRandom(inOrder.with(5, 6))).format();

    expect(wrong.slice(0, 9)).toBe("0123-4667");
    expect(wrong.slice(-4)).not.toBe(right.slice(-4));
  });

  test("não aparece quando o objeto vira JSON", () => {
    const code = RecoveryCode.generate(new ScriptedRandom(inOrder));

    expect(JSON.stringify({ code })).toBe('{"code":{}}');
  });

  test("lê de volta o código que mostrou", () => {
    expect(RecoveryCode.parse(written).format()).toBe(written);
  });

  test("aceita minúsculas, espaços e letras parecidas com números", () => {
    const typed = " oi23 4567 89ab cdef ghjk mnpq rstv wxyz ga42 ";

    const code = RecoveryCode.parse(typed);

    expect(code.format()).toBe(written);
    expect(code.bytes).toEqual(RecoveryCode.parse(written).bytes);
  });

  test.each(["–", "—", "‑", "\n", "\u00a0"])("aceita %j no lugar do traço", (separator) => {
    expect(RecoveryCode.parse(written.replaceAll("-", separator)).format()).toBe(written);
  });

  test.each([
    ["um caractere errado", written.replace("4567", "4667")],
    ["dois vizinhos trocados", written.replace("4567", "4657")],
    ["um grupo a menos", written.slice(0, -5)],
    ["um caractere a mais", `${written}0`],
    ["um caractere fora do alfabeto", written.replace("WXYZ", "WXZU")],
    ["nada digitado", ""],
  ])("recusa %s", (_case, typed) => {
    expect(() => RecoveryCode.parse(typed)).toThrow(InvalidRecoveryCodeError);
  });

  test("o erro não repete o que foi digitado", () => {
    const typed = written.replace("4567", "4667");

    expect(() => RecoveryCode.parse(typed)).toThrow(/^Código de recuperação digitado errado\.$/);
  });
});
