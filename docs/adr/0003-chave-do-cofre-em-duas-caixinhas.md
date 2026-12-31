# 0003. Chave do cofre em duas caixinhas

- **Status:** aceita
- **Data:** 2026-12-31

## Contexto

O cofre precisa abrir com a senha mestra e também com um código de recuperação, para quem esquecer a senha. O servidor não pode ajudar, porque nunca recebe nenhum dos dois. Trocar a senha mestra também não pode obrigar a cifrar todos os itens de novo.

## Decisão

Usar **criptografia de envelope**: os itens são cifrados com uma chave do cofre, de 256 bits sorteados, e essa chave é guardada em duas cópias cifradas.

| Caixinha | O que a abre | Como vira chave |
| --- | --- | --- |
| `master` | Senha mestra | Argon2id, com sal ([ADR 0002](0002-argon2id-com-noble-hashes.md)) |
| `recovery` | Código de recuperação, com 160 bits sorteados | HKDF-SHA-256, sem sal |

- O nome da caixinha entra como dado autenticado (AAD). Assim, uma não é aceita no lugar da outra.
- A chave do cofre tem um tipo próprio, `VaultKey`. Trocar a ordem dos argumentos ao fechar a caixinha vira erro de compilação.
- O código usa o alfabeto Base32 de Crockford e termina com 4 caracteres de conferência. Eles só apontam erro de cópia; não protegem nada.

## Alternativas descartadas

- **Cifrar os itens direto com a chave da senha mestra.** Tem uma peça a menos, mas cada troca de senha recifraria o cofre inteiro, e não haveria uma segunda entrada.
- **Argon2id também no código.** A lentidão protege segredo fácil de adivinhar. O código tem 160 bits sorteados, então ela só faria a pessoa esperar.
- **HKDF também na senha mestra.** É rápido para o dono e para o ladrão: testar senhas comuns ficaria milhares de vezes mais barato.
- **Sal no HKDF.** A RFC 5869 o recomenda, mas o deixa opcional. O código já é aleatório e único em cada cofre, e o sal seria mais um dado para guardar e sincronizar.

## Consequências

- Trocar a senha mestra refaz uma caixinha só. Os itens e o código do papel continuam valendo.
- A troca não alcança cópias antigas do cofre. Se a senha antiga pode ter vazado, é preciso sortear outra chave do cofre, recifrar os itens e trocar as senhas dos sites.
- Quem tiver o cofre e o papel com o código abre tudo, sem a senha mestra. O app precisa avisar isso ao mostrar o código.
- Perder a senha mestra e o código é perder o cofre.
