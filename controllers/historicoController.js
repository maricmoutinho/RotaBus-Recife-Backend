const db = require("../database/database");

// Função para salvar um novo histórico
const salvarHistorico = (req, res) => {
  const { latitude, longitude, nomeCorredor, endereco } = req.body;

  // Verifica se todos os campos foram enviados
  if (
    latitude === undefined ||
    longitude === undefined ||
    !nomeCorredor ||
    !endereco
  ) {
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatórios.",
    });
  }

  // Data e hora da consulta no formato ISO
  const dataConsulta = new Date().toISOString();

  // Comando SQL para inserir os dados
  const sql = `
    INSERT INTO historico
    (latitude, longitude, nomeCorredor, endereco, dataConsulta)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [latitude, longitude, nomeCorredor, endereco, dataConsulta],
    function (err) {
      if (err) {
        return res.status(500).json({
          mensagem: "Erro ao salvar no banco.",
          erro: err.message,
        });
      }

      res.status(201).json({
        mensagem: "Histórico salvo com sucesso!",
        id: this.lastID,
      });
    }
  );
};

// Função para listar todo o histórico
const listarHistorico = (req, res) => {
  const sql = "SELECT * FROM historico ORDER BY id DESC";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        mensagem: "Erro ao buscar histórico.",
        erro: err.message,
      });
    }

    res.status(200).json(rows);
  });
};

// Exporta as funções
module.exports = {
  salvarHistorico,
  listarHistorico,
};