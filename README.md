# CryPass

Cofre de senhas para Chrome e celular. Gera senhas fortes, guarda cada uma com um nome e copia para colar em qualquer site ou aplicativo. Uma senha mestra abre o cofre; o servidor só enxerga dados embaralhados.

> **Projeto de estudo, sem auditoria de segurança.** Não use como único lugar das suas senhas reais.

| Documento | Para quê |
| --- | --- |
| [docs/arquitetura.md](docs/arquitetura.md) | Como as peças se encaixam e por quê |
| [docs/seguranca.md](docs/seguranca.md) | O que protegemos, contra quem e como |
| [docs/design.md](docs/design.md) | Cores, letras e telas |
| [docs/adr](docs/adr) | Decisões de arquitetura e seus motivos |
| [docs/glossario.md](docs/glossario.md) | Os termos do projeto em uma linha |
| [docs/roteiro.md](docs/roteiro.md) | As 20 aulas e onde paramos |
| [CLAUDE.md](CLAUDE.md) | Regras que o Claude Code segue aqui |

## Desenvolvimento

Precisa do Node.js 26 ou mais novo.

| Comando | O que faz |
| --- | --- |
| `npm ci` | Instala as versões exatas do `package-lock.json` |
| `npm run check` | Confere tipos, lint e testes |

Para estudar, abra o repositório no Claude Code e digite `/aula`.
