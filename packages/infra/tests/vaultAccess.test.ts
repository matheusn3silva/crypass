import {
  DecryptionError,
  KdfParameters,
  RecoveryCode,
  Salt,
  VaultKey,
  VaultKeyWrapper,
} from "@crypass/core";
import { describe, expect, test } from "vitest";
import { Argon2KeyDeriver } from "../src/Argon2KeyDeriver";
import { HkdfRecoveryKeyDeriver } from "../src/HkdfRecoveryKeyDeriver";
import { WebCryptoCipher } from "../src/WebCryptoCipher";
import { WebCryptoRandomSource } from "../src/WebCryptoRandomSource";

// Aqui não há dublê: são as mesmas peças que o app vai usar.
describe("as duas entradas do cofre", () => {
  const random = new WebCryptoRandomSource();
  const cipher = new WebCryptoCipher();
  const wrapper = new VaultKeyWrapper(cipher);
  const passwords = new Argon2KeyDeriver();
  const codes = new HkdfRecoveryKeyDeriver();
  const cheapest = new KdfParameters({ memoryKiB: 19_456, passes: 2, parallelism: 1 });

  test("a senha mestra e o código abrem o mesmo item", async () => {
    const vaultKey = VaultKey.generate(random);
    const item = await cipher.encrypt(vaultKey.bytes, encode("senha falsa do e-mail"), "item-1");

    const masterKey = await passwords.derive("mestra-falsa", Salt.generate(random), cheapest);
    const masterBox = await wrapper.wrap(vaultKey, masterKey, "master");

    const code = RecoveryCode.generate(random);
    const recoveryBox = await wrapper.wrap(vaultKey, await codes.derive(code), "recovery");

    const byPassword = await wrapper.unwrap(masterBox, masterKey, "master");
    const typed = RecoveryCode.parse(code.format());
    const byCode = await wrapper.unwrap(recoveryBox, await codes.derive(typed), "recovery");

    for (const key of [byPassword, byCode]) {
      expect(decode(await cipher.decrypt(key.bytes, item, "item-1"))).toBe("senha falsa do e-mail");
    }
  });

  test("trocar a senha mestra não mexe no código nem nos itens", async () => {
    const vaultKey = VaultKey.generate(random);
    const item = await cipher.encrypt(vaultKey.bytes, encode("senha falsa do e-mail"), "item-1");
    const oldKey = await passwords.derive("mestra-antiga", Salt.generate(random), cheapest);
    const newKey = await passwords.derive("mestra-nova", Salt.generate(random), cheapest);
    const recoveryKey = await codes.derive(RecoveryCode.generate(random));
    const oldBox = await wrapper.wrap(vaultKey, oldKey, "master");
    const recoveryBox = await wrapper.wrap(vaultKey, recoveryKey, "recovery");

    const newBox = await wrapper.wrap(
      await wrapper.unwrap(oldBox, oldKey, "master"),
      newKey,
      "master",
    );

    const byCode = await wrapper.unwrap(recoveryBox, recoveryKey, "recovery");
    expect(decode(await cipher.decrypt(byCode.bytes, item, "item-1"))).toBe(
      "senha falsa do e-mail",
    );
    await expect(wrapper.unwrap(newBox, oldKey, "master")).rejects.toThrow(DecryptionError);
  });
});

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

function decode(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}
