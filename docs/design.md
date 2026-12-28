# Design

O protótipo clicável fica no canvas "CryPass" do Claude, com seis modelos (A a F). Este documento descreve o **modelo A**: escuro, roxo profundo, com cara de porta de cofre. Se outro for escolhido, troque as tabelas abaixo antes da aula 11; os nomes das cores continuam os mesmos, só mudam os valores.

## Cores

| Nome | Valor | Uso |
| --- | --- | --- |
| `bg` | `#0f0c16` | Fundo |
| `surface` | `#1a1425` | Campos |
| `surface-raised` | `#2a1f3d` | Botão secundário |
| `brand-deep` | `#2c1256` | Faixa do topo, a cor principal |
| `brand` | `#6d3bd1` | Botão principal, com texto branco |
| `brand-soft` | `#a98bff` | Chaves, item ativo, barras |
| `highlight` | `#cdbcff` | Aviso de cópia, botão de entrada, texto de ação |
| `text` | `#f3effa` | Texto |
| `text-muted` | `#a79fb8` | Texto de apoio |
| `line` | `#2f2542` | Divisórias |
| `field-line` | `#7a669f` | Contorno de campos |
| `alert` | `#ffb27a` | Conflito, símbolos da senha, foco do teclado |
| `error` | `#ff9b8a` | Erro |

Roxo escuro nunca é cor de texto sobre o fundo: não dá leitura. Contraste mínimo de 4,5:1.

As telas usam sempre o nome da cor (variável CSS), nunca o valor direto. É isso que permite trocar de modelo, ou oferecer tema claro e escuro, sem reescrever telas.

## Letras

Geist nas telas, Geist Mono nas senhas, embutidas no app (sem baixar do Google). Senhas usam cor por tipo: letras em `text`, números em `#b79cff`, símbolos em `alert`.

## Regras

- Extensão com 380 × 600 px. Alvos de toque de 44 px ou mais no celular. Cantos de 10 px.
- Cada item tem um desenho de chave sorteado na criação. O desenho **nunca** é calculado a partir da senha: revelaria algo sobre ela.
- A senha aparece escondida até a pessoa pedir.
- Toda cópia mostra a contagem até a limpeza.
- Respeitar a preferência de menos movimento do sistema.
- Textos curtos, na voz direta: "Abrir cofre", "Copiar senha", "Guardar no cofre".

## Telas

Entrada, cofre, item, gerar senha, nova senha, criar senha mestra, chave reserva, cofre no celular, conflito de sincronização.
