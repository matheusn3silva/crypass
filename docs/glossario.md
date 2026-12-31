# Glossário

| Termo | O que é |
| --- | --- |
| AAD | Dado associado: um texto que não é cifrado, mas entra na conta do lacre. No CryPass, é a etiqueta que diz de qual item é o envelope |
| Adaptador | Classe que cumpre um contrato do núcleo conversando com o mundo de fora, como o navegador ou o servidor |
| ADR | Registro de uma decisão de arquitetura: o contexto, a escolha, o que foi descartado e as consequências |
| AES-GCM | A cifra dos itens do cofre: esconde o conteúdo e já coloca o lacre |
| Agregado | Grupo de objetos com uma única porta de entrada, que garante as regras de todos |
| Argon2id | Conta lenta e pesada em memória que transforma a senha mestra em chave; cada palpite custa caro ao ladrão |
| Ataque de downgrade | Convencer o app a usar uma proteção mais fraca do que ele aceitaria; por isso `KdfParameters` tem um mínimo |
| Ataque offline | O ladrão testa senhas na própria máquina, em uma cópia roubada, sem servidor para bloquear as tentativas |
| Autenticidade | Garantia de que ninguém alterou o conteúdo; no AES-GCM, vem do lacre de 16 bytes |
| Base32 de Crockford | Alfabeto de 32 letras e números, sem I, L e O, que no papel se confundem com 1 e 0, e sem U |
| Chave do cofre | Chave sorteada que cifra os itens; não muda quando a senha mestra muda |
| CI | Integração contínua: a cada envio, um servidor baixa o projeto do zero e roda as verificações |
| Classe | Molde que diz quais dados um objeto tem e o que ele sabe fazer |
| Código de recuperação | Segunda entrada do cofre, sorteada pelo app e anotada no papel, para quem esquecer a senha mestra |
| Compilador | Programa que lê o código e o confere ou traduz. Aqui, o TypeScript só confere |
| Composição | Uma classe tem outra por dentro e mostra só o que escolher |
| Construtor | Código que roda quando o objeto nasce; confere e guarda os valores |
| Construtor privado | Só a própria classe consegue criar o objeto; quem está fora passa por métodos como `generate` e `parse`, que garantem as regras |
| Conventional Commits | Padrão de mensagem de commit que começa pelo tipo da mudança: `feat`, `fix`, `docs`, `test`, `chore` |
| Cópia defensiva | Duplicar um dado ao receber ou entregar, para ninguém de fora mexer no original |
| Criptografia de envelope | Uma chave cifra os dados, e outra cifra essa chave; trocar a segunda não obriga a cifrar os dados de novo |
| Criptografia simétrica | Aquela em que a mesma chave fecha e abre |
| Dependência | Pacote de outra pessoa que o projeto usa |
| Dígitos de conferência | Caracteres calculados a partir dos outros, como no fim do CPF; acusam erro de cópia, mas não protegem nada |
| Encapsulamento | O objeto controla os próprios dados; de fora, só se usa o que ele oferece |
| Entidade | Objeto com identidade: continua o mesmo quando os dados mudam, porque o `id` não muda |
| Entropia | Medida, em bits, de quantas senhas o sorteio poderia ter gerado; cada bit a mais dobra o trabalho de adivinhar |
| Expressão regular | Padrão que descreve um texto, para conferir ou trocar partes dele; em `/[IL]/g`, qualquer I ou L |
| Hash | Resultado de uma conta sem volta; serve para conferir um dado sem guardá-lo |
| Herança | Uma classe é um tipo de outra e recebe tudo o que ela tem, até o que não devia |
| HKDF | Conta rápida que transforma um segredo já sorteado em chave; não serve para senha escolhida por uma pessoa |
| Injeção de dependência | O objeto recebe pronto aquilo de que precisa, em vez de criar por conta própria |
| Interface | Contrato que diz o que um objeto sabe fazer, sem dizer como |
| Inversão de dependência | O núcleo define o contrato e o detalhe técnico se adapta a ele; é o D de SOLID |
| IV | Valor sorteado a cada cifragem, para a mesma senha nunca dar o mesmo texto cifrado; não é segredo, mas não pode se repetir com a mesma chave |
| KDF | Função de derivação de chave: transforma um segredo em uma chave do tamanho que a cifra exige |
| Lint | Revisor automático que aponta uso arriscado em código que os tipos aceitam |
| Lockfile | Arquivo com a versão exata de cada dependência, para todos instalarem o mesmo |
| LTS | Versão com suporte longo, que recebe correções por anos |
| Mock | Dublê usado no teste no lugar da peça real, com resultado combinado |
| Monorepo | Um repositório com várias partes do sistema dentro |
| Normalização (NFC) | Deixar em uma forma única os textos iguais na tela, mas gravados com códigos diferentes, como o “é” |
| Objeto | O que se cria a partir de uma classe, com valores próprios |
| Objeto de valor | Objeto definido só pelos seus valores, que não muda depois de criado |
| Pacote | Pasta de código com um `package.json`, que pode ser instalada ou usada por outra |
| Passagem | No Argon2id, percorrer toda a memória reservada uma vez; mais passagens gastam mais tempo, não mais memória |
| Polimorfismo | Objetos de classes diferentes atendem à mesma chamada, cada um do seu jeito |
| Promise | Objeto que representa um resultado que ainda não ficou pronto; com `await`, o código espera sem travar o resto |
| Pull request | Pedido para juntar uma branch na principal, com espaço para revisão antes |
| Referência | O caminho até uma lista ou objeto; o `=` copia o caminho, não o conteúdo |
| Rotação de chave | Trocar uma chave por outra e cifrar de novo o que ela protegia; necessária quando a antiga pode ter vazado |
| Sal | Valor sorteado que entra na conta junto com a senha; não é segredo, e obriga o ladrão a atacar um cofre por vez |
| Teste automatizado | Código que usa o nosso código e confere se o resultado é o esperado |
| Teste de integração | Confere se as peças reais funcionam juntas, sem dublê |
| Teste de resposta conhecida | Compara o nosso resultado com um valor fixo, calculado por outra implementação |
| Texto cifrado | O conteúdo depois de cifrado; sem a chave, não diz nada |
| Viés | Quando alguns resultados de um sorteio saem mais que outros |
