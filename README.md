# Confere

Protótipo de um site para escritórios de contabilidade fecharem o mês com menos trabalho manual. Funciona junto com o sistema contábil que o escritório já usa.

## O que faz

- **Painel:** mostra, por cliente, documentos que faltam e lançamentos em dúvida.
- **Documentos:** monta a mensagem de cobrança do que falta.
- **Extrato:** lê arquivos OFX no próprio navegador, sem enviar nem gravar.
- **Extrato em PDF:** lê o texto copiado do PDF, confere o saldo e aponta as linhas que não entendeu.
- **Revisão:** classifica pelo histórico do cliente e separa só os casos duvidosos.
- **Pergunta ao cliente:** monta a mensagem sobre lançamentos sem identificação.
- **Tela do cliente:** o cliente explica cada movimento pelo celular, e a resposta vira sugestão de conta para o contador confirmar. Simulada no mesmo navegador.
- **Divisão:** reparte um lançamento entre várias contas, como principal e juros.
- **Resultado do mês:** mostra quanto foi classificado sozinho e estima o tempo poupado.
- **Exportação:** gera um CSV de lançamentos.

## Como abrir

Abra `index.html` no navegador. Não precisa instalar nada.

## Limites atuais

- Empresas, valores e códigos de conta são fictícios.
- As colunas do CSV são uma proposta. Falta ajustá-las ao layout `.NLI` do Questor e testar a importação.
- Não há login, servidor nem banco de dados.

## Arquivos

- `index.html`: estrutura da página
- `estilo.css`: visual
- `app.js`: leitura do OFX, regras de classificação e telas
