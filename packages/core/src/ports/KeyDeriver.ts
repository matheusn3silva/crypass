import type { KdfParameters } from "../domain/KdfParameters";
import type { Salt } from "../domain/Salt";

export interface KeyDeriver {
  /**
   * Transforma a senha mestra em uma chave de 32 bytes.
   * A mesma senha, com o mesmo sal e os mesmos parâmetros, dá sempre a mesma chave.
   */
  derive(masterPassword: string, salt: Salt, parameters: KdfParameters): Promise<Uint8Array>;
}
