export interface VaultItemDetails {
  readonly name: string;
  readonly username: string;
  readonly site: string;
  readonly password: string;
}

export class VaultItem {
  readonly #id: string;
  readonly #details: VaultItemDetails;

  constructor(id: string, details: VaultItemDetails) {
    if (id === "") {
      throw new RangeError("O item precisa de um id.");
    }
    if (details.name.trim() === "") {
      throw new RangeError("O item precisa de um nome.");
    }
    // Aceitar senha vazia permitiria apagar uma senha boa em silêncio ao editar.
    if (details.password === "") {
      throw new RangeError("O item precisa de uma senha.");
    }

    this.#id = id;
    this.#details = Object.freeze({ ...details });
  }

  get id(): string {
    return this.#id;
  }

  get details(): VaultItemDetails {
    return this.#details;
  }

  edit(details: VaultItemDetails): VaultItem {
    return new VaultItem(this.#id, details);
  }
}
