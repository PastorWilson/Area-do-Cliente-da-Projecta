const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const db = require("../database/db");

/*
=====================================
USUÁRIOS
=====================================
*/

// Listar usuários
router.get("/usuarios", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const [usuarios] = await db.execute(`
            SELECT id, name, email, role
            FROM users
        `);

        res.json(usuarios);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao listar usuários" });
    }
});


// Buscar usuário por ID
router.get("/usuarios/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.execute(
            "SELECT * FROM users WHERE id = ?",
            [id]
        );

        if (!rows.length) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar usuário" });
    }
});


// Tickets do usuário
router.get("/usuarios/:id/tickets", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        const [tickets] = await db.execute(
            "SELECT * FROM tickets WHERE user_id = ? ORDER BY created_at DESC",
            [id]
        );

        res.json(tickets);

    } catch (error) {
        console.error(error);
        res.status(500).json([]);
    }
});


/*
=====================================
TICKETS (ADMIN)
=====================================
*/

// Ver ticket (ADMIN)
router.get(
    "/tickets/:id",
    authMiddleware,
    adminMiddleware,
    async (req, res) => {
        try {
            const { id } = req.params;

            // Buscar ticket
            const [ticket] = await db.execute(
                "SELECT * FROM tickets WHERE id = ?",
                [id]
            );

            if (!ticket.length) {
                return res.status(404).json({
                    message: "Ticket não encontrado"
                });
            }

            // Buscar mensagens (CORRIGIDO)
            const [mensagens] = await db.execute(
                `SELECT 
                    tm.id,
                    tm.ticket_id,
                    tm.user_id,
                    tm.message,
                    tm.is_admin,
                    tm.created_at,
                    u.name
                 FROM ticket_messages tm
                 JOIN users u ON u.id = tm.user_id
                 WHERE tm.ticket_id = ?
                 ORDER BY tm.created_at ASC`,
                [id]
            );

            res.json({
                ticket: ticket[0],
                mensagens
            });

        } catch (error) {
            console.error("Erro ao buscar ticket:", error);
            res.status(500).json({
                message: "Erro ao buscar ticket"
            });
        }
    }
);

// Responder ticket (ADMIN)
router.post(
    "/tickets/:id/responder",
    authMiddleware,
    adminMiddleware,
    async (req, res) => {
        try {
            const { id } = req.params;
            const { mensagem } = req.body;
            const adminId = req.user.id;

            if (!mensagem || !mensagem.trim()) {
                return res.status(400).json({
                    message: "Mensagem obrigatória"
                });
            }

            // inserir mensagem (CORRIGIDO)
            await db.execute(
                `INSERT INTO ticket_messages
                 (ticket_id, user_id, message, is_admin)
                 VALUES (?, ?, ?, ?)`,
                [id, adminId, mensagem, 1] // 1 = admin
            );

            // atualizar status do ticket
            await db.execute(
                "UPDATE tickets SET status = 'aguardando_cliente' WHERE id = ?",
                [id]
            );

            res.json({
                message: "Resposta enviada com sucesso"
            });

        } catch (error) {
            console.error("Erro responder ticket:", error);
            res.status(500).json({
                message: "Erro ao responder ticket"
            });
        }
    }
);

module.exports = router;