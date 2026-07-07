const express = require("express");
const cors = require("cors");

// Importa o banco de dados (cria a conexão e a tabela)
require("./database/database");

// Importa as rotas
const historicoRoutes = require("./routes/historico");

// Cria a aplicação Express
const app = express();

// Porta do servidor
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota inicial (opcional)
app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Corredores de Ônibus funcionando!"
  });
});

// Rotas do histórico
app.use("/historico", historicoRoutes);

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});