# 0002. Argon2id com a @noble/hashes

- **Status:** aceita
- **Data:** 2026-12-30

## Contexto

A senha mestra vira chave com o Argon2id, que a Web Crypto não oferece. Escrever o nosso seria criptografia inventada, então precisamos de uma biblioteca. Ela recebe a senha mestra, por isso a origem do código pesa tanto quanto a velocidade.

Tempo para uma chave com 64 MiB, 3 passagens e paralelismo 4, na primeira execução. Medianas de 5 processos novos no Node.js 26, em um notebook com Intel Core i5-3230M:

| Opção | Tempo |
| --- | --- |
| `hash-wasm` 4.13.0 | 373 ms |
| `@noble/hashes` 2.5.1, sem pausas | 809 ms |
| `@noble/hashes` 2.5.1, com pausa a cada 50 ms | 1.022 ms |

## Decisão

Usar a `@noble/hashes`, em versão exata, só em `packages/infra`, atrás do contrato `KeyDeriver`. A conta faz uma pausa a cada 50 ms para a tela não congelar.

## Alternativas descartadas

- **`hash-wasm`.** É mais rápida e deixaria mais folga para aumentar o custo, mas exige `'wasm-unsafe-eval'` na extensão, não publica prova de origem do pacote e não informa auditoria.
- **Pausa a cada 10 ms, o padrão da biblioteca.** Levou 1.487 ms, quase o dobro da versão sem pausas.

## Consequências

- A extensão não precisa liberar WebAssembly, e o código da biblioteca pode ser lido.
- A auditoria externa da `@noble/hashes` é da versão 1.0.0, que ainda não tinha Argon2. Um teste compara a nossa chave com a do Argon2id do Node.js, feito por outra equipe.
- Abrir o cofre demora mais do que com WebAssembly. Um atacante usa código nativo, então a diferença só pesa para nós.
- Trocar de biblioteca no futuro é escrever outro adaptador. O teste garante que a chave continua a mesma.

Rever esta decisão se abrir o cofre passar de 2 segundos em um celular real, na aula 17.
