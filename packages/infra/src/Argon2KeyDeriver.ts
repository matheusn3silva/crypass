import type { KdfParameters, KeyDeriver, Salt } from "@crypass/core";
import { argon2idAsync } from "@noble/hashes/argon2.js";

const KEY_LENGTH = 32;
// De quanto em quanto tempo a conta devolve a vez à tela. Sem pausa, o app congelaria.
const PAUSE_EVERY_MS = 50;

export class Argon2KeyDeriver implements KeyDeriver {
  derive(masterPassword: string, salt: Salt, parameters: KdfParameters): Promise<Uint8Array> {
    const { memoryKiB, passes, parallelism } = parameters.costs;

    // Um mesmo "é" pode ter dois códigos: sem o NFC, a senha certa falharia em outro aparelho.
    return argon2idAsync(masterPassword.normalize("NFC"), salt.bytes, {
      m: memoryKiB,
      t: passes,
      p: parallelism,
      dkLen: KEY_LENGTH,
      asyncTick: PAUSE_EVERY_MS,
    });
  }
}
