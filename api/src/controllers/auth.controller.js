const jwt = require("jsonwebtoken");
const pool = require("../database/db");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
        "INSERT INTO users (name,email,password) VALUES (?,?,?)",
        [name, email, hash]
    );

    res.json({ message: "Usuário criado" });
};


exports.login = async (req, res) => {
    const { email, password } = req.body;

    const [rows] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    const user = rows[0];

    if (!user)
        return res.status(400).json({ error: "Usuário não encontrado" });

    const valid = await bcrypt.compare(password, user.password);

    if (!valid)
        return res.status(401).json({ error: "Senha inválida" });

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "8h" }
    );

    res.json({
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
};