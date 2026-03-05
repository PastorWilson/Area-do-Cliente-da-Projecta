const pool = require("../database/db");


exports.list = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM invoices WHERE user_id = $1",
    [req.userId]
  );

  res.json(result.rows);
};