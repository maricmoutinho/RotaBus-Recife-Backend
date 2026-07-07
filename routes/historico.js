const express = require("express");
const router = express.Router();

// Importa as funções do controller
const {
  salvarHistorico,
  listarHistorico,
} = require("../controllers/historicoController");

// Rota para salvar um novo histórico
router.post("/", salvarHistorico);

// Rota para listar todo o histórico
router.get("/", listarHistorico);

// Exporta as rotas
module.exports = router;