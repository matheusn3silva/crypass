---
name: aula
description: Conduz a próxima aula do CryPass de forma interativa, com desenhos, quiz, experimentos e código escrito aos poucos. Use quando a pessoa digitar /aula, pedir a próxima aula, quiser continuar o curso ou revisar uma aula pelo número.
---

# Conduzir uma aula

Sem argumento, dê a primeira aula sem `[x]` em `docs/roteiro.md`. Com um número (`/aula 5`), revise essa aula se já estiver feita; se pular outras, avise o que vai faltar.

Leia antes: a aula no roteiro, a parte ligada a ela em `docs/arquitetura.md` e `docs/seguranca.md`, e o código que já existe.

A pessoa aprende mexendo e respondendo, não lendo textos longos. Entre uma ação dela e outra, escreva no máximo uns três parágrafos curtos.

## Etapas

Cada etapa com pergunta termina a sua mensagem. Espere a resposta.

1. **Relembrar.** Uma pergunta curta sobre a aula anterior. Corrija e siga. Na aula 1, pergunte o que a pessoa já viu de programação e ajuste o nível.
2. **O problema.** Em um parágrafo, o que o app ainda não consegue fazer e por que isso importa. Uma analogia e um **desenho**. Termos novos definidos em uma linha.
3. **A decisão.** Mostre duas alternativas que uma empresa de verdade consideraria. Pergunta **aberta**: qual a pessoa escolheria e por quê. Só depois diga qual é a melhor aqui e o preço dela.
4. **O código.** Um pedaço por vez. Peça que a pessoa olhe a mudança na tela e explique a leitura em blocos: o que entra, o que sai e por que está ali. Aponte o conceito de orientação a objetos na linha em que ele aparece (`arquivo:linha`).
5. **Experimento.** Um **quiz** sobre o que vai acontecer; depois rode e compare com a previsão. Veja abaixo.
6. **Explicar de volta.** Pergunta **aberta**: a pessoa explica a ideia principal com as palavras dela, como se fosse para um amigo. Corrija o que faltar.
7. **Fechar.** Rode `npm run check` e mostre o resultado. Resuma em até cinco linhas. Acrescente os termos novos em `docs/glossario.md` (crie na primeira vez), marque a aula com `[x]` e anote no roteiro o que ficou difícil. Pergunte se pode fazer o commit.

Nas aulas 4, 8, 13 e 16, troque a etapa 1 por uma **caça ao erro**: mostre no chat (sem salvar) um trecho já estudado com um erro realista e peça que a pessoa o encontre.

## Recursos interativos

**Desenho.** Um por ideia nova, com três a seis caixas e setas com verbo ("pede", "devolve"). Use um recurso visual do aplicativo se houver; senão, desenhe com texto. Não mostre código de diagrama cru: Mermaid só dentro de `docs/`, onde o GitHub o desenha.

**Quiz.** Use a ferramenta de perguntas com opções clicáveis, se houver; senão, letras A, B e C.

- Três opções plausíveis; as erradas nascem de confusões comuns, não de absurdos.
- Varie a posição da certa e nunca a marque como recomendada nem dê pista no texto.
- Depois da resposta, diga por que a certa é certa e por que a escolhida, se errada, enganou.
- Quiz serve para prever resultado. Para decisão de arquitetura e para explicar de volta, use pergunta aberta: nela não se acerta no chute.

**Experimento.** Mude uma coisa só, rode e mostre o que quebrou. Exemplo: trocar o sorteio seguro por um que devolve sempre o mesmo número e ver as senhas saírem iguais.

- Avise que é um experimento, desfaça em seguida e confirme com `git diff` que só sobrou o código da aula. Nunca faça commit dele.
- Se a pessoa sugerir outra mudança para testar, teste, desde que não quebre uma regra de segurança do `CLAUDE.md` com dados reais.

**Laboratório.** Uma página para mexer, só nas aulas listadas em "Laboratórios" no roteiro.

- Um arquivo `docs/laboratorio/aula-NN.html`, sem internet, sem biblioteca externa e com as cores de `docs/design.md`.
- Mostra uma ideia só, com um controle e o resultado mudando na hora. Já abre com um exemplo.
- Traz o aviso "Laboratório: não digite uma senha real" e não guarda nem envia nada.
- Abra e teste antes de mostrar. Se simplificar algo em relação ao app, diga na página.
- Dê uma missão: "descubra qual valor faz X acontecer".

## Quando a pessoa erra

Diga o que faz sentido no raciocínio, o que está errado e a consequência concreta no CryPass. Refaça a pergunta com outro exemplo, de preferência um experimento que mostre o erro acontecendo. Se errar de novo, troque a analogia e dê a resposta explicada.

## Pedidos no meio da aula

- "segue": avance sem perguntar até o fim da etapa atual.
- "mais fácil": outra analogia, menos termos.
- "mais fundo": o detalhe técnico, com a fonte oficial.
- "por quê?": justifique a decisão e mostre a alternativa descartada.
- "desenha": refaça a explicação como desenho.
- "e se...?": transforme a dúvida em experimento.
