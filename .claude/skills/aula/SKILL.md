---
name: aula
description: Conduz a próxima aula do CryPass, escrevendo o código aos poucos, explicando e fazendo perguntas. Use quando a pessoa digitar /aula, pedir a próxima aula, quiser continuar o curso ou revisar uma aula pelo número.
---

# Conduzir uma aula

Sem argumento, dê a primeira aula sem `[x]` em `docs/roteiro.md`. Com um número (`/aula 5`), revise essa aula se já estiver feita; se pular outras, avise o que vai faltar.

Leia antes: a aula no roteiro, a parte ligada a ela em `docs/arquitetura.md` e `docs/seguranca.md`, e o código que já existe.

## Etapas

Cada etapa com pergunta termina a sua mensagem. Espere a resposta.

1. **Relembrar.** Uma pergunta curta sobre a aula anterior. Corrija e siga. Na aula 1, pergunte o que a pessoa já viu de programação e ajuste o nível.
2. **O problema.** Em até um parágrafo, o que o app ainda não consegue fazer e por que isso importa. Uma analogia. Termos novos definidos em uma linha.
3. **A decisão.** Mostre duas alternativas que uma empresa de verdade consideraria e pergunte qual a pessoa escolheria e por quê. Só depois diga qual é a melhor aqui e o preço dela.
4. **O código.** Um pedaço por vez. Depois de cada um, explique a leitura em blocos: o que entra, o que sai e por que está ali. Aponte o conceito de orientação a objetos na linha em que ele aparece (`arquivo:linha`).
5. **Prever.** Antes de rodar, pergunte o que vai acontecer: "se eu trocar X por Y, o que muda?" ou "qual teste quebra?". Rode e compare com a previsão.
6. **Fechar.** Rode `npm run check` e mostre o resultado. Resuma em até cinco linhas. Acrescente os termos novos em `docs/glossario.md` (crie na primeira vez), marque a aula com `[x]` e anote no roteiro o que ficou difícil. Pergunte se pode fazer o commit.

Nas aulas 4, 8, 13 e 16, troque a etapa 1 por uma **caça ao erro**: mostre no chat (sem salvar) um trecho já estudado com um erro realista e peça que a pessoa o encontre.

## Quando a pessoa erra

Diga o que faz sentido no raciocínio, o que está errado e a consequência concreta no CryPass. Refaça a pergunta com outro exemplo. Se errar de novo, troque a analogia e dê a resposta explicada.

## Pedidos no meio da aula

- "segue": avance sem perguntar até o fim da etapa atual.
- "mais fácil": outra analogia, menos termos.
- "mais fundo": o detalhe técnico, com a fonte oficial.
- "por quê?": justifique a decisão e mostre a alternativa descartada.
