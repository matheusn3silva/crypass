import { describe, expect, test } from "vitest";
import { Vault } from "../../src/domain/Vault";
import { VaultItem } from "../../src/domain/VaultItem";

function createItem(id: string, password = "senha-falsa"): VaultItem {
  return new VaultItem(id, {
    name: "E-mail",
    username: "ana@exemplo.com",
    site: "https://exemplo.com",
    password,
  });
}

function createVault(...items: VaultItem[]): Vault {
  const vault = new Vault();
  items.forEach((item) => {
    vault.add(item);
  });
  return vault;
}

describe("Vault", () => {
  test("guarda dois itens com o mesmo nome", () => {
    const vault = createVault(createItem("id-1"), createItem("id-2"));

    expect(vault.items.map((item) => item.id)).toEqual(["id-1", "id-2"]);
  });

  test("recusa id repetido e mantém o item que já estava lá", () => {
    const original = createItem("id-1", "senha-antiga");
    const vault = createVault(original);

    expect(() => {
      vault.add(createItem("id-1", "senha-nova"));
    }).toThrow("Já existe");
    expect(vault.find("id-1")).toBe(original);
  });

  test("altera só o item com o mesmo id", () => {
    const vault = createVault(createItem("id-1"), createItem("id-2"));

    vault.update(createItem("id-1", "senha-nova"));

    expect(vault.find("id-1")?.details.password).toBe("senha-nova");
    expect(vault.find("id-2")?.details.password).toBe("senha-falsa");
  });

  test("remove só o item pedido", () => {
    const vault = createVault(createItem("id-1"), createItem("id-2"));

    vault.remove("id-1");

    expect(vault.items.map((item) => item.id)).toEqual(["id-2"]);
  });

  test("recusa alterar ou remover um item que não existe", () => {
    const vault = createVault();

    expect(() => {
      vault.update(createItem("id-1"));
    }).toThrow("não está no cofre");
    expect(() => {
      vault.remove("id-1");
    }).toThrow("não está no cofre");
  });

  test("não perde itens quando alguém mexe na lista devolvida", () => {
    const vault = createVault(createItem("id-1"));

    (vault.items as VaultItem[]).pop();

    expect(vault.items).toHaveLength(1);
  });
});
