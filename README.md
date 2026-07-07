# 🚍 RotaBus Recife - Backend

Backend desenvolvido em Node.js para armazenar e disponibilizar o histórico de consultas realizadas pelo aplicativo mobile.

A API foi criada como parte da atividade prática de Desenvolvimento Mobile.

## Objetivo

Persistir o relacionamento entre a localização do usuário e os dados obtidos da API pública do Dados Recife.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- Cors
- Nodemon

## Funcionalidades

- Receber consultas realizadas pelo aplicativo;
- Armazenar informações no banco de dados;
- Disponibilizar histórico de consultas;
- Comunicação com o aplicativo React Native.

## Rotas

### GET


GET /historico


Retorna o histórico das consultas realizadas.

### POST


POST /historico


Salva uma nova consulta realizada pelo usuário.

## Estrutura


src/
│
├── controllers/
├── models/
├── routes/
├── config/
└── server.js


## Como executar

### Clone o projeto

bash
git clone https://github.com/maricmoutinho/RotaBus-Reecife-Backend


### Entre na pasta

bash
cd RotaBus-Recife-Backend


### Instale as dependências

bash
npm install


### Configure o banco de dados

Edite o arquivo de configuração informando:

text
Host
Usuário
Senha
Banco de dados


### Execute

bash
npm start


ou

bash
npm run dev


## Banco de dados

O backend utiliza MySQL para armazenar o histórico das consultas realizadas pelo aplicativo.

## Autor

Maria Clara Moutinho
