const bcrypt = require("bcrypt");
const mysql = require("mysql2/promise");

// conexão com banco
const pool = mysql.createPool({
  host: "localhost",
  user: "projecta",
  password: "Pr@jecta101",
  database: "portal_cliente",
});

async function gerar() {
  try {
    const nome = "admin";
    const email = "admin@email.com";
    const senha = "123456";
    const role = "admin"

    // 🔐 gerar hash
    const hash = await bcrypt.hash(senha, 10);

    console.log("HASH GERADO:");
    console.log(hash);

    // 💾 inserir no banco
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password,role) VALUES (?, ?, ?,?)",
      [nome, email, hash,role]
    );

    console.log("✅ Usuário criado com sucesso!");
    console.log("ID:", result.insertId);

  } catch (error) {
    console.error("Erro:", error);
  } finally {
    await pool.end();
  }
}

gerar();