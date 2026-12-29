export type CharacterType = "lowercase" | "uppercase" | "digits" | "symbols";

export class PasswordPolicy {
  static readonly MIN_LENGTH = 8;
  static readonly MAX_LENGTH = 64;

  readonly #length: number;
  readonly #characterTypes: ReadonlySet<CharacterType>;

  constructor(length: number, characterTypes: readonly CharacterType[]) {
    if (
      !Number.isInteger(length) ||
      length < PasswordPolicy.MIN_LENGTH ||
      length > PasswordPolicy.MAX_LENGTH
    ) {
      throw new RangeError("Tamanho de senha fora do permitido.");
    }
    if (characterTypes.length === 0) {
      throw new RangeError("Escolha pelo menos um tipo de caractere.");
    }

    this.#length = length;
    this.#characterTypes = new Set(characterTypes);
  }

  get length(): number {
    return this.#length;
  }

  allows(type: CharacterType): boolean {
    return this.#characterTypes.has(type);
  }
}
