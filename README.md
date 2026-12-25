# BAIXADA GAMES

Primeira versão visual de uma loja de jogos para PC, feita com Next.js.

## Requisitos
- Windows 10 ou 11
- Node.js instalado (versão LTS)
- Internet para instalar as dependências

## Como abrir no Windows
1. Extraia `BAIXADA-GAMES.zip`.
2. Abra a pasta `baixada-games`.
3. Clique na barra de endereço do Explorador de Arquivos, digite `cmd` e pressione Enter.
4. No terminal, execute:
   ```bash
   npm install
   ```
5. Depois execute:
   ```bash
   npm run dev
   ```
6. Abra `http://localhost:3000` no navegador.

Se a porta 3000 estiver ocupada, o Next.js poderá mostrar outra porta, como 3001. Abra o endereço exibido no terminal.

## Como cadastrar jogos nesta versão
Edite `data/games.js`. Cada item tem título, categoria, preço, descrição e uma cor de capa provisória. Salve o arquivo; a página será atualizada automaticamente.

## Importante
Esta entrega é o protótipo inicial da loja. Os botões ainda não processam pagamentos nem entregam jogos. Antes de vender, será necessário conectar banco de dados, autenticação, um provedor de pagamento, armazenamento seguro e links de download autorizados. Não coloque arquivos executáveis públicos ou chaves secretas no código do navegador.


## Painel administrativo (versão local inicial)

1. Na pasta principal do projeto, crie um arquivo chamado `.env.local`.
2. Dentro dele, escreva `ADMIN_PASSWORD=sua-senha-forte`, substituindo pelo segredo que você escolher.
3. Pare o servidor com `Ctrl + C` e inicie novamente com `npm run dev`.
4. Acesse `http://localhost:3000/admin` e entre com essa senha.
5. Cadastre, edite e exclua jogos. Os dados ficam em `data/games.json` nesta versão local.

**Segurança e publicação:** esta é uma base de desenvolvimento local, não uma loja pronta para receber pagamentos ou arquivos de clientes. Antes de publicar na internet, devemos trocar a autenticação simples por autenticação robusta, proteger operações contra abuso, usar banco de dados e armazenamento apropriado. O arquivo `data/games.json` funciona para testes locais; hospedagens serverless podem não preservar alterações nesse arquivo. Nunca publique `.env.local`.
