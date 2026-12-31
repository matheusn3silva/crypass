# Segurança

## Contra quem protegemos

| Situação | Protege? | Como |
| --- | --- | --- |
| Vazamento do banco no servidor | Sim, se a senha mestra for forte | Só há dados cifrados; adivinhar custa caro por causa do Argon2id |
| Notebook roubado com o cofre trancado | Sim, idem | O disco só tem dados cifrados |
| Alguém espiando a rede | Sim | HTTPS, e o conteúdo já sai cifrado |
| Servidor adulterando ou misturando itens | Sim, é detectado | AES-GCM com identidade do item amarrada (AAD) |
| Servidor devolvendo versão antiga | Em parte | O aparelho recusa revisão menor que a última que viu; aparelho novo não tem como saber |
| Vírus no computador com o cofre aberto | **Não** | Ele lê a tela, o teclado e a área de transferência |
| Site falso | **Em parte** | Copiar e colar não confere o endereço; mostramos o site salvo ao lado da senha |
| Senha mestra fraca | **Não** | Nenhuma criptografia compensa |
| Senha mestra e código de recuperação perdidos | **Não há volta** | É o preço de ninguém mais conseguir abrir |

O servidor ainda enxerga: e-mail, quantidade de itens, tamanho aproximado e horários.

## Chaves

Analogia: a chave do cofre fica dentro de duas caixinhas. Uma abre com a senha mestra, a outra com o código de recuperação.

```mermaid
flowchart TD
  M[Senha mestra] -->|Argon2id + sal| K1[Chave A]
  R[Código de recuperação] -->|HKDF| K2[Chave B]
  V[Chave do cofre<br/>256 bits sorteados]
  K1 -->|fecha uma cópia| V
  K2 -->|fecha outra cópia| V
  V -->|AES-256-GCM| I[Cada item do cofre]
```

Trocar a senha mestra só refaz a caixinha A, sem recifrar tudo. Se houver suspeita de que a senha antiga vazou, isso não basta: é preciso sortear outra chave do cofre, recifrar os itens e trocar as senhas dos sites. As alternativas descartadas estão no [ADR 0003](adr/0003-chave-do-cofre-em-duas-caixinhas.md).

## Parâmetros

| Item | Valor |
| --- | --- |
| Argon2id | 64 MiB, 3 passagens, paralelismo 4, sal de 16 bytes, saída de 32 bytes. Acima do mínimo da OWASP (19 MiB, 2 passagens, paralelismo 1) |
| Parâmetros do Argon2id | Gravados junto do cofre, para poder aumentar depois. O app recusa valores abaixo do mínimo da OWASP, senão um servidor malicioso poderia enfraquecê-los |
| Cifra | AES-256-GCM, IV de 96 bits sorteado a cada gravação |
| AAD dos itens | versão do formato, id do cofre, id do item e revisão |
| AAD das caixinhas | `crypass:v1:vault-key:master` e `crypass:v1:vault-key:recovery` |
| Código de recuperação | 160 bits sorteados, em 32 caracteres do Base32 de Crockford, mais 4 de conferência: 9 grupos de 4 |
| Chave do código | HKDF-SHA-256, sem sal, `info` igual a `crypass:v1:recovery-key`, saída de 32 bytes |
| Senha gerada | 20 caracteres por padrão, de 8 a 64, com pelo menos um de cada tipo marcado e sem viés de sorteio |
| Senha mestra | Mínimo de 15 caracteres e estimativa de força; o app oferece sortear seis palavras |

A Web Crypto não oferece Argon2id de forma ampla, então usamos a `@noble/hashes`, em JavaScript puro ([ADR 0002](adr/0002-argon2id-com-noble-hashes.md)). Assim a política de conteúdo da extensão não precisa liberar WebAssembly. Medir o tempo em um celular real na aula 17; a meta é até 2 segundos.

## Com o cofre aberto

- Tranca sozinho após 5 minutos sem uso, ao bloquear a tela do computador e ao fechar o navegador.
- A chave aberta fica em `chrome.storage.session`: em memória, acessível só às páginas da extensão. Essa API guarda texto, então a chave fica em forma legível na memória; é o risco aceito para não pedir a senha mestra a cada 30 segundos.
- A área de transferência é limpa em 30 segundos. Limites: o histórico do Windows (Win+V) pode guardar uma cópia, e na PWA a limpeza só acontece com o app na frente.
- Não buscamos ícones de sites: isso contaria a terceiros onde a pessoa tem conta.

## Permissões da extensão

| Permissão | Uso |
| --- | --- |
| `storage` | Guardar a chave da sessão e preferências |
| `alarms` | Limpar a cópia e trancar o cofre |
| `offscreen` | Mexer na área de transferência com o popup fechado |
| `clipboardWrite` | Copiar |
| `idle` | Perceber que o computador foi bloqueado |
| Endereço do Supabase (a partir da aula 14) | Sincronizar |

Sem acesso a páginas visitadas e sem scripts dentro de sites: é o maior corte de risco que copiar e colar nos dá.

## PWA

O código vem da hospedagem a cada atualização. Se ela for invadida, pode entregar uma versão que rouba a senha mestra. Reduzimos com hospedagem só de arquivos, política de conteúdo rígida, nenhum script de terceiros e verificação em duas etapas nas contas de publicação.

## Antes de confiar senhas reais

- [ ] Todas as aulas concluídas e `npm run check` sem falhas
- [ ] Backup cifrado exportado e restaurado com sucesso em outro aparelho
- [ ] Recuperação pelo código testada de ponta a ponta
- [ ] Revisão por alguém de segurança que não escreveu o código

Até lá, use dados de teste e mantenha as senhas reais em um gerenciador já auditado.
