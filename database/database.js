const sqlite3 = require("sqlite3").verbose();

// Cria (ou conecta) ao banco de dados
const db = new sqlite3.Database("./database/onibus.db", (err) => {
  if (err) {
    console.error("Erro ao conectar ao banco de dados:", err.message);
  } else {
    console.log("Banco de dados conectado com sucesso!");

    // ============================
    // TABELA HISTÓRICO
    // ============================
    db.run(
      `
      CREATE TABLE IF NOT EXISTS historico (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        nomeCorredor TEXT NOT NULL,
        endereco TEXT NOT NULL,
        dataConsulta TEXT NOT NULL
      )
      `,
      (err) => {
        if (err) {
          console.error("Erro ao criar tabela histórico:", err.message);
        } else {
          console.log("Tabela 'historico' pronta para uso!");
        }
      }
    );

    // ============================
    // TABELA CORREDORES
    // ============================
    db.run(
      `
      CREATE TABLE IF NOT EXISTS corredores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nomeCorredor TEXT NOT NULL,
        bairro TEXT NOT NULL,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL
      )
      `,
      (err) => {
        if (err) {
          console.error("Erro ao criar tabela corredores:", err.message);
        } else {
          console.log("Tabela 'corredores' pronta para uso!");
        }
      }
    );
  }
});

// Exporta a conexão para ser usada em outros arquivos
module.exports = db;