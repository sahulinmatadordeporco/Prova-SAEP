README: Prova SAEP
Este projeto é um sistema de Gerenciamento de Tarefas com uma API RESTful em Node.js/Express e um Frontend em HTML/JS puro, utilizando PostgreSQL como banco de dados.

Como Executar
1. Configuração do Banco de Dados
Crie o banco de dados SAEP no PostgreSQL.

Execute as queries para criar as tabelas usuario e tarefas (as mesmas fornecidas no pgAdmin).

2. Configuração da API (Backend)
Na pasta raiz do projeto, instale as dependências:

Bash

npm install
Crie o arquivo .env e insira suas credenciais do banco:

PORT=3000
DB_DATABASE=SAEP
DB_USER=postgres
DB_PASSWORD=SUA_SENHA_AQUI

# 

3. Iniciar o Servidor
No terminal, na pasta raiz:

npm run dev
O servidor deve rodar na porta 3000.

4. Acessar o Frontend
Localize e abra o arquivo frontend/index.html no seu navegador utilizando o LiveServer.

Use o menu para navegar entre as telas de Cadastro de Usuários, Cadastro de Tarefas e Gerenciamento de Tarefas (CRUD completo).
