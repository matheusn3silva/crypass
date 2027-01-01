import { describe, expect, test } from "vitest";
import { VaultItem } from "../../src/domain/VaultItem";

const EMAIL = {
  name: "E-mail",
  username: "ana@exemplo.com",
  site: "https://exemplo.com",
  password: "senha-falsa-1",
};

describe("VaultItem", () => {
  test("continua o mesmo item depois de renomeado", () => {
    const item = new VaultItem("id-1", EMAIL);

    const renamed = item.edit({ ...item.details, name: "E-mail antigo" });

    expect(renamed.id).toBe("id-1");
    expect(renamed.details).toEqual({ ...EMAIL, name: "E-mail antigo" });
  });

  test("editar não altera o item original", () => {
    const item = new VaultItem("id-1", EMAIL);

    item.edit({ ...EMAIL, password: "senha-falsa-2" });

    expect(item.details.password).toBe("senha-falsa-1");
  });

  test("não muda quando os dados originais mudam", () => {
    const details = { ...EMAIL };
    const item = new VaultItem("id-1", details);

    details.password = "trocada-por-fora";

    expect(item.details.password).toBe("senha-falsa-1");
  });

  test("não deixa alterar os dados por fora", () => {
    const item = new VaultItem("id-1", EMAIL);

    expect(() => Object.assign(item.details, { password: "x" })).toThrow(TypeError);
  });

  test.each([{ name: "  " }, { password: "" }])("recusa editar com %o", (change) => {
    const item = new VaultItem("id-1", EMAIL);

    expect(() => item.edit({ ...EMAIL, ...change })).toThrow(RangeError);
  });

  test("recusa um item sem id", () => {
    expect(() => new VaultItem("", EMAIL)).toThrow(RangeError);
  });
});
