const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "projecta",
  password: "Pr@jecta101",
  database: "portal_cliente",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;