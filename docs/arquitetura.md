# Arquitetura

## Resumo das decisões

| Assunto | Escolha | Por quê | O que perdemos |
| --- | --- | --- | --- |
| Computador | Extensão do Chrome (Manifest V3) | Abre com um clique, código empacotado e assinado | Só existe dentro do navegador; em programas, copia e cola |
| Celular | PWA, um site que se instala como app | O Chrome comum de celular não roda extensões; a PWA serve Android e iPhone com o mesmo código | Sem preenchimento automático; depende da hospedagem |
| Sincronização | Supabase (PostgreSQL + login), só com dados cifrados | Funciona entre qualquer aparelho e ensina banco, login e regras de acesso | Projeto gratuito pausa após uma semana sem uso |
| Núcleo | TypeScript orientado a objetos, sem dependência de tela ou navegador | Um só motor para os dois apps, fácil de testar | Mais arquivos e interfaces no começo |
| Telas | React com componentes de função | Padrão de mercado; as mesmas telas servem aos dois apps | O React atual não é orientado a objetos; convivem dois estilos |
| Empacotador | Vite, com o `manifest.json` escrito à mão | O manifesto que você lê é o que roda | Sem recarga automática da extensão |

`chrome.storage.sync` foi descartado: guarda cerca de 100 KB no total (8 KB por item) e não chega à PWA.

## Camadas

Pense em uma loja de chaves. O chaveiro (núcleo) sabe fazer chaves e não quer saber se o pedido veio do balcão ou do telefone. Balcão e telefone (adaptadores) mudam; o ofício, não. O nome disso é **arquitetura hexagonal**, ou "portas e adaptadores".

```mermaid
flowchart LR
  subgraph Apps
    EXT[apps/extension<br/>popup, service worker]
    PWA[apps/mobile<br/>PWA]
  end
  UI[packages/ui<br/>telas React]
  subgraph CORE[packages/core]
    APP[application<br/>casos de uso]
    DOM[domain<br/>entidades e regras]
    PORT[ports<br/>interfaces]
    APP --> DOM
    APP --> PORT
  end
  INF[packages/infra<br/>adaptadores]
  EXT --> UI
  PWA --> UI
  UI --> APP
  EXT --> INF
  PWA --> INF
  INF -. implementa .-> PORT
```

A seta sempre aponta para dentro: o núcleo não conhece ninguém.

```text
crypass/
  packages/
    core/src/
      domain/        PasswordPolicy, PasswordGenerator, VaultItem, Vault
      application/   CreateVault, UnlockVault, SaveItem, SyncVault, ...
      ports/         RandomSource, KeyDeriver, Cipher, VaultStore, SyncGateway, ...
    infra/           WebCryptoRandomSource, WebCryptoCipher, Argon2KeyDeriver, IndexedDbVaultStore, SupabaseSyncGateway
    ui/              componentes e telas
  apps/
    extension/       manifest.json, popup, service worker, offscreen
    mobile/          PWA
  supabase/          tabelas e regras de acesso
```

As pastas nascem na aula que precisar delas. Cada pacote tem `src/`, com o código do app, e `tests/`, com os testes nas mesmas subpastas: `src/domain/Vault.ts` é testado em `tests/domain/Vault.test.ts`.

## Classes principais

| Classe ou interface | Papel | Conceito que ela ensina |
| --- | --- | --- |
| `PasswordPolicy` | Tamanho e tipos de caractere; não deixa existir política inválida | Classe, encapsulamento, objeto de valor |
| `PasswordGenerator` | Sorteia a senha seguindo a política | Injeção de dependência |
| `RandomSource` | "Me dê um número aleatório" | Interface, polimorfismo |
| `VaultItem` | Nome, usuário, site, senha e histórico | Entidade e identidade |
| `Vault` | Coleção de itens; busca, inclui, altera, remove | Composição, agregado |
| `KeyDeriver`, `RecoveryKeyDeriver`, `Cipher` | Derivar chave, cifrar e decifrar | Inversão de dependência (o D de SOLID) |
| `VaultKey`, `RecoveryCode` | Chave do cofre e código de recuperação; não deixam existir valor inválido | Tipo próprio em vez de bytes soltos, construtor privado |
| `VaultKeyWrapper` | Fecha e abre as duas caixinhas da chave do cofre | Reuso: usa a mesma `Cipher` dos itens |
| `VaultStore`, `SyncGateway` | Guardar no aparelho, conversar com o servidor | Padrões Repository e Gateway |
| `UnlockVault`, `SaveItem`, ... | Um caso de uso por classe | Responsabilidade única (o S de SOLID) |

## Extensão: três partes, três tempos de vida

- **Popup:** a janelinha. Morre assim que você clica fora, ou seja, justamente na hora de colar.
- **Service worker:** o funcionário de plantão. O Chrome o desliga após 30 segundos parado e o acorda quando há serviço. Não pode guardar nada importante em variável.
- **Offscreen:** página invisível, usada só para mexer na área de transferência.

Por isso a chave do cofre aberto fica em `chrome.storage.session` (memória, some ao fechar o navegador), e limpar a cópia e trancar o cofre são alarmes do Chrome (`chrome.alarms`), não `setTimeout`. O alarme aceita no mínimo 30 segundos a partir do Chrome 120, que será a versão mínima.

## Sincronização

O aparelho manda; o servidor é um depósito. Tudo funciona sem internet e sincroniza depois.

São dois acessos diferentes:

- **Login (e-mail e código):** é o crachá. Diz ao servidor quais caixas são suas.
- **Senha mestra:** é a chave da caixa. O servidor nunca a recebe.

Cada item viaja sozinho, cifrado, com um número de revisão:

```mermaid
sequenceDiagram
  participant A as Computador
  participant S as Supabase
  participant B as Celular
  A->>S: item 7, eu parti da revisão 3
  S-->>A: aceito, agora é a 4
  B->>S: item 7, eu parti da revisão 3
  S-->>B: recusado, já está na 4
  B->>S: me mande a revisão 4
  B->>B: guarda as duas versões e pergunta
```

- **Conflito:** ficam as duas versões até a pessoa escolher; a outra vai para o histórico por 30 dias. "A última gravação vence" foi descartado: pode apagar a senha que funciona.
- **Exclusão:** o item vira uma lápide (marca de apagado), para outro aparelho não o ressuscitar.
- **Novidades:** cada cofre tem um contador no servidor, incrementado na mesma transação da gravação. O aparelho pede "tudo depois do número N". Relógio de aparelho não decide nada.

### Tabelas

| `vaults` | `vault_items` |
| --- | --- |
| `id`, `user_id` | `id`, `vault_id`, `user_id` |
| `kdf` (algoritmo, sal, parâmetros) | `revision` |
| `wrapped_key_master` | `iv`, `ciphertext` |
| `wrapped_key_recovery` | `deleted` |
| `change_counter` | `change_seq`, `updated_at` |

Row Level Security (RLS) ligada nas duas: o próprio banco só devolve linhas em que `user_id` é o de quem está logado.

O servidor fica atrás da interface `SyncGateway`. Trocar o Supabase por outro serviço é escrever outro adaptador, sem tocar no núcleo.
