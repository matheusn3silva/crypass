import type { VaultItem } from "./VaultItem";

export class Vault {
  readonly #items = new Map<string, VaultItem>();

  get items(): readonly VaultItem[] {
    return [...this.#items.values()];
  }

  find(id: string): VaultItem | undefined {
    return this.#items.get(id);
  }

  add(item: VaultItem): void {
    // Sem esta checagem, um id repetido apagaria o item antigo em silêncio.
    if (this.#items.has(item.id)) {
      throw new Error("Já existe um item com este id.");
    }
    this.#items.set(item.id, item);
  }

  update(item: VaultItem): void {
    this.#requireExisting(item.id);
    this.#items.set(item.id, item);
  }

  remove(id: string): void {
    this.#requireExisting(id);
    this.#items.delete(id);
  }

  #requireExisting(id: string): void {
    if (!this.#items.has(id)) {
      throw new Error("Este item não está no cofre.");
    }
  }
}
