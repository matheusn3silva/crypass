# Design

Um desenho só, a porta de cofre, em dois temas: **escuro** (modelo A) e **claro** (modelo B). O protótipo clicável fica no [canvas "CryPass"](https://claude.ai/artifact/7DJWMJ4nuhjYBxqE3xDtwA) do Claude (só abre na conta de quem o criou), na página "Escolhido: A e B".

O app segue o tema do sistema (`prefers-color-scheme`). Nas configurações, a pessoa pode fixar claro ou escuro.

## Cores

As telas usam sempre o **nome** da cor (variável CSS), nunca o valor. O nome diz a função, não a cor: por isso `band`, e não "roxo escuro". Trocar de tema é trocar a tabela, sem mexer nas telas.

| Nome | Escuro | Claro | Uso |
| --- | --- | --- | --- |
| `bg` | `#0f0c16` | `#ffffff` | Fundo |
| `field` | `#1a1425` | `#ffffff` | Campos |
| `field-line` | `#7a669f` | `#80739c` | Contorno de campos |
| `text` | `#f3effa` | `#1c1030` | Texto |
| `text-muted` | `#a79fb8` | `#5d5470` | Texto de apoio |
| `band` | `#2c1256` | `#dccbfa` | Faixa do topo |
| `on-band` | `#ffffff` | `#1c1030` | Texto sobre a faixa |
| `on-band-muted` | `#d9ccf5` | `#46366a` | Texto de apoio sobre a faixa |
| `brand` | `#6d3bd1` | `#6d3bd1` | Botão principal, com texto branco |
| `accent` | `#a98bff` | `#6d3bd1` | Chaves, aba ativa, barras |
| `highlight` | `#cdbcff` | `#5426ad` | Aviso de cópia, botão de entrada, texto de ação |
| `on-highlight` | `#160d26` | `#ffffff` | Texto sobre `highlight` |
| `soft` | `#2a1f3d` | `#ebe2fb` | Botão secundário |
| `panel` | `#1d1430` | `#efe7fd` | Topo do gerador |
| `nav` | `#15101f` | `#faf7ff` | Barra de abas |
| `line` | `#2f2542` | `#ddd3ee` | Divisórias |
| `track` | `#3a2b55` | `#d3c3f3` | Fundo das barras |
| `digit` | `#b79cff` | `#6d3bd1` | Números da senha |
| `symbol` | `#ffb27a` | `#a8420a` | Símbolos da senha, conflito |
| `focus` | `#ffb27a` | `#a8420a` | Contorno do foco do teclado |
| `error` | `#ff9b8a` | `#b3261e` | Erro |

Contraste mínimo: 4,5:1 para texto e 3:1 para contornos. As combinações desta tabela foram calculadas e passam; a mais justa é `symbol` sobre `soft` no claro, em 4,9:1. Mudou uma cor, calcule de novo.

## Letras

Geist nas telas, Geist Mono nas senhas, embutidas no app (sem baixar do Google). Senhas usam cor por tipo: letras em `text`, números em `digit`, símbolos em `symbol`.

## Regras

- Extensão com 380 × 600 px. Alvos de toque de 44 px ou mais no celular. Cantos de 10 px.
- Cada item tem um desenho de chave sorteado na criação. O desenho **nunca** é calculado a partir da senha: revelaria algo sobre ela.
- A senha aparece escondida até a pessoa pedir.
- Toda cópia mostra a contagem até a limpeza.
- Respeitar a preferência de menos movimento do sistema.
- Textos curtos, na voz direta: "Abrir cofre", "Copiar senha", "Guardar no cofre".

## Telas

Entrada, cofre, item, gerar senha, nova senha, criar senha mestra, chave reserva, cofre no celular, conflito de sincronização.
