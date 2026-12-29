import type { RandomSource } from "../ports/RandomSource";
import type { CharacterType, PasswordPolicy } from "./PasswordPolicy";

const ALPHABETS: readonly { type: CharacterType; characters: string }[] = [
  { type: "lowercase", characters: "abcdefghijklmnopqrstuvwxyz" },
  { type: "uppercase", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { type: "digits", characters: "0123456789" },
  { type: "symbols", characters: "!@#$%&*()-_=+?" },
];

const MAX_ATTEMPTS = 100;

export class PasswordGenerator {
  readonly #random: RandomSource;

  constructor(random: RandomSource) {
    this.#random = random;
  }

  generate(policy: PasswordPolicy): string {
    const groups = ALPHABETS.filter(({ type }) => policy.allows(type)).map(
      ({ characters }) => characters,
    );

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const password = this.#draw(groups.join(""), policy.length);
      if (groups.every((group) => hasAnyOf(password, group))) {
        return password;
      }
    }
    // Com um sorteio honesto, 100 falhas seguidas não acontecem na prática.
    throw new Error("O sorteio não trouxe todos os tipos pedidos.");
  }

  #draw(characters: string, length: number): string {
    let password = "";
    for (let i = 0; i < length; i++) {
      password += this.#pick(characters);
    }
    return password;
  }

  #pick(characters: string): string {
    const character = characters[this.#random.nextInt(characters.length)];
    // Sem esta checagem, um sorteio com defeito viraria uma senha errada em silêncio.
    if (character === undefined) {
      throw new RangeError("Sorteio fora do alfabeto.");
    }
    return character;
  }
}

function hasAnyOf(password: string, group: string): boolean {
  return Array.from(password).some((character) => group.includes(character));
}
