import type { RecoveryCode } from "../domain/RecoveryCode";

export interface RecoveryKeyDeriver {
  /**
   * Transforma o código de recuperação em uma chave de 32 bytes.
   * O mesmo código dá sempre a mesma chave.
   */
  derive(code: RecoveryCode): Promise<Uint8Array>;
}
