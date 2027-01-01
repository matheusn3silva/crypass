import { describe, expect, test } from "vitest";
import { PasswordPolicy, type CharacterType } from "../../src/domain/PasswordPolicy";

describe("PasswordPolicy", () => {
  test("guarda o tamanho e os tipos pedidos", () => {
    const policy = new PasswordPolicy(20, ["lowercase", "digits"]);

    expect(policy.length).toBe(20);
    expect(policy.allows("digits")).toBe(true);
    expect(policy.allows("symbols")).toBe(false);
  });

  test.each([8, 64])("aceita o tamanho %d, no limite", (length) => {
    expect(new PasswordPolicy(length, ["digits"]).length).toBe(length);
  });

  test.each([7, 65, 12.5, NaN])("recusa o tamanho %d", (length) => {
    expect(() => new PasswordPolicy(length, ["digits"])).toThrow(RangeError);
  });

  test("recusa uma política sem tipo de caractere", () => {
    expect(() => new PasswordPolicy(20, [])).toThrow(RangeError);
  });

  test("não muda quando a lista original muda", () => {
    const types: CharacterType[] = ["digits"];
    const policy = new PasswordPolicy(20, types);

    types.push("symbols");

    expect(policy.allows("symbols")).toBe(false);
  });
});
