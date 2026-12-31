import type { RecoveryCode, RecoveryKeyDeriver } from "@crypass/core";

const KEY_BITS = 256;
// Separa os usos: outro texto aqui, com o mesmo código, daria outra chave.
const PURPOSE = new TextEncoder().encode("crypass:v1:recovery-key");
// O código já é sorteado, com 160 bits, e único em cada cofre: não há senha repetida para separar.
const NO_SALT = new Uint8Array();

export class HkdfRecoveryKeyDeriver implements RecoveryKeyDeriver {
  async derive(code: RecoveryCode): Promise<Uint8Array> {
    const secret = new Uint8Array(code.bytes);
    const material = await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits"]);
    const algorithm = { name: "HKDF", hash: "SHA-256", salt: NO_SALT, info: PURPOSE };

    return new Uint8Array(await crypto.subtle.deriveBits(algorithm, material, KEY_BITS));
  }
}
