import type { RandomSource } from "../ports/RandomSource";

// Base32 de Crockford: deixa de fora I, L e O, que no papel se confundem com 1 e 0, e o U.
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
// Montada com o alfabeto acima, para a regra existir em um lugar só.
const COMPLETE_CODE = new RegExp(`^[${ALPHABET}]{36}$`);
const SECRET_LENGTH = 32;
const GROUPS = 9;
// Maior primo que cabe em 4 caracteres: assim, um caractere errado sempre muda o resto.
const CHECK_PRIME = 1_048_573;

export class InvalidRecoveryCodeError extends Error {
  override readonly name = "InvalidRecoveryCodeError";

  constructor() {
    super("Código de recuperação digitado errado.");
  }
}

export class RecoveryCode {
  readonly #secret: string;

  private constructor(secret: string) {
    this.#secret = secret;
  }

  /** Sorteia 32 caracteres de 5 bits cada: 160 bits. */
  static generate(random: RandomSource): RecoveryCode {
    const draw = () => ALPHABET.charAt(random.nextInt(ALPHABET.length));
    return new RecoveryCode(Array.from({ length: SECRET_LENGTH }, draw).join(""));
  }

  /** Lê o que a pessoa digitou. Falha se o tamanho ou a conferência não baterem. */
  static parse(typed: string): RecoveryCode {
    const text = typed
      .toUpperCase()
      // Qualquer traço: celular e editor de texto trocam "-" por "–" ou "—".
      .replace(/[\s\p{Dash}]/gu, "")
      .replace(/O/g, "0")
      .replace(/[IL]/g, "1");
    const secret = text.slice(0, SECRET_LENGTH);

    if (!COMPLETE_CODE.test(text) || text !== secret + checkDigits(secret)) {
      throw new InvalidRecoveryCodeError();
    }
    return new RecoveryCode(secret);
  }

  /** O texto para a pessoa anotar. Não se chama `toString` para não ir a um log sem querer. */
  format(): string {
    const text = this.#secret + checkDigits(this.#secret);
    return Array.from({ length: GROUPS }, (_, i) => text.slice(i * 4, i * 4 + 4)).join("-");
  }

  /** O segredo que vira chave. Não usa `format`: mudar o visual não pode mudar a chave. */
  get bytes(): Uint8Array {
    return Uint8Array.from(this.#secret, (symbol) => symbol.charCodeAt(0));
  }
}

// Como os dígitos finais do CPF: o resto de uma divisão, que muda se alguém copiar errado.
function checkDigits(secret: string): string {
  let rest = 0;
  for (const symbol of secret) {
    rest = (rest * 32 + ALPHABET.indexOf(symbol)) % CHECK_PRIME;
  }
  const places = [32 ** 3, 32 ** 2, 32, 1];
  return places.map((place) => ALPHABET.charAt(Math.floor(rest / place) % 32)).join("");
}
