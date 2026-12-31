# Roteiro das aulas

Marque `[x]` ao terminar. Em **Notas**, o que ficou difícil e precisa voltar.

## Fase 1: fundação e orientação a objetos

- [x] **1. A oficina.** Conferir Git e Node.js no computador; projeto, TypeScript, testes e lint. _Pacote, dependência, lockfile, compilador, monorepo._
- [x] **2. `PasswordPolicy`.** A primeira classe. _Classe, objeto, construtor, encapsulamento, objeto de valor._
- [x] **3. `PasswordGenerator`.** Sorteio seguro e testável. _Interface, injeção de dependência, polimorfismo, entropia, viés._
- [x] **4. `VaultItem` e `Vault`.** O cofre em memória, e testes automáticos no GitHub. _Entidade, composição contra herança, agregado, CI._

## Fase 2: criptografia

- [x] **5. Da senha mestra à chave.** _Hash, sal, KDF, Argon2id, adaptador._
- [x] **6. Cifrar e decifrar.** _Simétrica, AES-GCM, IV, AAD, autenticidade._
- [x] **7. As duas caixinhas.** Chave do cofre, senha mestra e código de recuperação. _Criptografia de envelope, HKDF._

## Fase 3: o app sem tela

- [ ] **8. Casos de uso.** Criar, abrir, guardar, trocar. _SOLID, camada de aplicação, dublê de teste._
- [ ] **9. Guardar no aparelho.** _IndexedDB, Repository, migração de formato._

## Fase 4: a extensão

- [ ] **10. Manifest V3.** A extensão abre no Chrome. _Manifesto, permissão, service worker, CSP._
- [ ] **11. Primeiro uso e entrada.** Já com tema claro e escuro. _React, componente, estado, propriedades, variável CSS._
- [ ] **12. Cofre, item e gerador.** _Lista, formulário, acessibilidade._
- [ ] **13. Copiar, limpar e trancar.** _Offscreen, alarme, ciclo de vida._

**Marco: versão 0.1, funcionando em um computador.**

## Fase 5: sincronização

- [ ] **14. O servidor.** _PostgreSQL, SQL, autenticação contra autorização, RLS._
- [ ] **15. Enviar e receber.** _Offline primeiro, revisão, lápide, transação._
- [ ] **16. Conflitos.** _Concorrência otimista._

## Fase 6: o celular

- [ ] **17. PWA.** Instalar e usar sem internet. _Manifesto web, cache, desempenho._
- [ ] **18. Publicar o site.** _Hospedagem, cabeçalhos de segurança, implantação._

## Fase 7: acabamento

- [ ] **19. Backup e troca da senha mestra.** _Exportação cifrada, rotação de chave._
- [ ] **20. Revisão de segurança e publicação.** _Modelo de ameaças, auditoria de dependências, Chrome Web Store._

## Treino de leitura

- **Ao fim de cada aula:** um teste curto com um trecho da própria aula. O que entra, o que sai e o que pode dar errado?
- **Depois da aula 20:** simulados de leitura de código e de entrevista, com trechos de todas as aulas.

## Laboratórios

Páginas para mexer, criadas na própria aula em `docs/laboratorio/`. Só onde ver acontecer ensina mais do que ler.

| Aula | Mexer em | Descobrir |
| --- | --- | --- |
| [3](laboratorio/aula-03.html) | Tamanho e tipos de caractere | O que aumenta mais a força: um símbolo ou mais comprimento |
| [5](laboratorio/aula-05.html) | Memória e passagens do Argon2id | Por que demorar um segundo protege você e atrapalha o ladrão |
| [6](laboratorio/aula-06.html) | O ataque e a proteção | Quem barra cada ataque: a chave, o lacre ou a etiqueta |
| [7](laboratorio/aula-07.html) | Senha mestra e código de recuperação | Como duas chaves abrem o mesmo cofre |
| 13 | Fechar o popup e esperar | Quem está vivo quando chega a hora de limpar a cópia |
| 16 | Dois aparelhos sem internet | Como nasce um conflito e por que nenhuma senha some |

## Notas

- **Aula 1.** Rever quem pega cada erro: tipos acusam o que não existe ou não encaixa; lint acusa uso arriscado; teste acusa resultado errado.
- **Aula 3.** Rever a diferença entre posição e caractere (o `nextInt` devolve a posição no alfabeto) e o limite de tentativas: o `generate` só repete se a política pede dois tipos ou mais, e desiste com erro depois de 100. Rever também entropia: o tamanho pesa mais que os tipos de caractere, porque é o expoente da conta.
- **Aula 4.** Rever referência e cópia: depois de `this.#lista = lista` existe uma lista só, com dois nomes. A busca por texto no cofre ficou para a aula 12, junto da tela que vai usá-la, e o sorteio do `id` ainda precisa de um adaptador, na aula 8.
- **Aula 5.** Rever a diferença entre o login de um site, em que o servidor compara hashes, e o cofre, em que a senha mestra vira chave no aparelho e nada é comparado. Dentro do cofre os itens são cifrados, não são hashes: quem abre lê tudo; retomar na aula 6. Rever também memória e passagens (64 MiB com 3 passagens ocupam 64 MiB) e a cópia defensiva, que voltou no `Salt`.
- **Aula 6.** Rever quem barra cada ataque: sem a chave ninguém lê, o lacre acusa um conteúdo alterado, e a etiqueta (AAD) acusa um envelope trocado, que chega com o lacre intacto. Rever também a regra para escolher: hash para conferir, criptografia para ler de novo. Falta montar a etiqueta completa, com versão do formato, id do cofre, id do item e revisão; entra quando o cofre for guardado no aparelho.
- **Aula 7.** Rever o que fica dentro das caixinhas: uma cópia da chave do cofre, não as senhas. Rever a assinatura do método: o tipo depois dos dois pontos diz o que sai, e o `parse` devolve um objeto `RecoveryCode`, não um texto. Rever também os tamanhos do código: 32 caracteres sorteados mais 4 de conferência, 36 no total. A rotação da chave do cofre, para quando a senha antiga vazou, fica para a aula 19.
