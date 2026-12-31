import { DecryptionError, type Cipher, type EncryptedData } from "@crypass/core";

const KEY_LENGTH = 32;
const IV_LENGTH = 12;

export class WebCryptoCipher implements Cipher {
  async encrypt(
    key: Uint8Array,
    plaintext: Uint8Array,
    associatedData: string,
  ): Promise<EncryptedData> {
    const cryptoKey = await importKey(key, "encrypt");
    // Repetir um IV com a mesma chave quebra o AES-GCM, então cada chamada sorteia outro.
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
    const ciphertext = await crypto.subtle.encrypt(
      aesGcm(iv, associatedData),
      cryptoKey,
      new Uint8Array(plaintext),
    );
    return { iv, ciphertext: new Uint8Array(ciphertext) };
  }

  async decrypt(key: Uint8Array, data: EncryptedData, associatedData: string): Promise<Uint8Array> {
    const cryptoKey = await importKey(key, "decrypt");
    const algorithm = aesGcm(data.iv, associatedData);
    const ciphertext = new Uint8Array(data.ciphertext);
    try {
      return new Uint8Array(await crypto.subtle.decrypt(algorithm, cryptoKey, ciphertext));
    } catch {
      throw new DecryptionError();
    }
  }
}

function importKey(key: Uint8Array, usage: "encrypt" | "decrypt"): Promise<CryptoKey> {
  // A Web Crypto aceitaria 16 bytes e usaria o AES-128 sem avisar.
  if (key.length !== KEY_LENGTH) {
    throw new RangeError("A chave precisa ter 32 bytes.");
  }
  return crypto.subtle.importKey("raw", new Uint8Array(key), "AES-GCM", false, [usage]);
}

function aesGcm(iv: Uint8Array, associatedData: string): AesGcmParams {
  return {
    name: "AES-GCM",
    iv: new Uint8Array(iv),
    additionalData: new TextEncoder().encode(associatedData),
  };
}
