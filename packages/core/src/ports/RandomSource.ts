export interface RandomSource {
  /**
   * Sorteia um inteiro de 0 até `maxExclusive - 1`, todos com a mesma chance.
   * No app, precisa vir de `crypto.getRandomValues`: senha previsível é senha fraca.
   */
  nextInt(maxExclusive: number): number;
}
