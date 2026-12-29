# 0001. Monorepo com npm workspaces

- **Status:** aceita
- **Data:** 2026-12-28

## Contexto

O CryPass terá dois apps, a extensão do Chrome e a PWA, que dependem do mesmo núcleo. Uma correção no núcleo pode exigir ajuste nos dois. Se ela chegar a um só, o outro fica com uma falha que a equipe acredita ter corrigido.

## Decisão

Manter núcleo, adaptadores, telas e apps no mesmo repositório, ligados por npm workspaces, recurso que já vem com o Node.js.

## Alternativas descartadas

- **Um repositório por parte.** Cada app escolheria quando atualizar o núcleo, mas uma correção exigiria três repositórios, uma publicação e duas atualizações.
- **pnpm ou Turborepo.** São mais rápidos em projetos grandes, mas seriam mais uma ferramenta para instalar e manter.

## Consequências

- Uma mudança que atravessa núcleo e apps cabe em um commit, e a verificação roda sobre tudo.
- Os apps usam sempre o núcleo atual; não dá para segurar um deles em uma versão antiga.
- O acesso ao código vale para o repositório inteiro.
- Os apps continuam sendo publicados separadamente. Por um tempo, os aparelhos podem ter versões diferentes, e o formato dos dados precisa prever isso.

Rever esta decisão se o núcleo passar a ser usado por projetos de fora do CryPass.
