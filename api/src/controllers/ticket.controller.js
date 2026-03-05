const pool = require("../database/db");

exports.createTicket = async (req, res) => {
    try {
        const { titulo, categoria, descricao } = req.body;
        const userId = req.user.id;

        const [result] = await pool.query(
            `INSERT INTO tickets 
            (user_id, titulo, categoria, status) 
            VALUES (?, ?, ?, ?)`,
            [userId, titulo, categoria || null, "aberto"]
        );

        const ticketId = result.insertId;

        // 🔥 cria primeira mensagem automaticamente
        if (descricao) {
            await pool.query(
                `INSERT INTO ticket_messages 
                (ticket_id, user_id, message, is_admin)
                VALUES (?, ?, ?, 0)`,
                [ticketId, userId, descricao]
            );
        }

        res.status(201).json({ message: "Chamado criado", ticketId });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao criar chamado" });
    }
};

// Listar todos
exports.getTickets = async (req, res) => {
    try {
        const userId = req.user.id;

        const [rows] = await pool.query(
            "SELECT * FROM tickets WHERE user_id = ? ",
            [userId]
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar chamados" });
    }
};


exports.getTicketById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const [ticket] = await pool.query(
            "SELECT * FROM tickets WHERE id = ? AND user_id = ?",
            [id, userId]
        );

        if (ticket.length === 0) {
            return res.status(404).json({ message: "Chamado não encontrado" });
        }

        const [messages] = await pool.query(
            `SELECT * FROM ticket_messages 
             WHERE ticket_id = ? 
             ORDER BY created_at ASC`,
            [id]
        );

        res.json({
            ticket: ticket[0],
            messages
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar chamado" });
    }
};

exports.sendMessage = async (req, res) => {
    try {
        const { ticket_id, message } = req.body;
        const userId = req.user.id;

        // verifica se ticket pertence ao usuário
        const [ticket] = await pool.query(
            "SELECT * FROM tickets WHERE id = ? AND user_id = ?",
            [ticket_id, userId]
        );

        if (ticket.length === 0) {
            return res.status(404).json({ message: "Chamado não encontrado" });
        }

        await pool.query(
            `INSERT INTO ticket_messages 
            (ticket_id, user_id, message, is_admin)
            VALUES (?, ?, ?, 0)`,
            [ticket_id, userId, message]
        );

        // atualiza status
        await pool.query(
            "UPDATE tickets SET status = ? WHERE id = ?",
            ["aguardando_suporte", ticket_id]
        );

        res.status(201).json({ message: "Mensagem enviada" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao enviar mensagem" });
    }
};

exports.getAllTicketsAdmin = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Acesso negado" });
        }

        const [rows] = await pool.query(`
            SELECT t.*, u.nome 
            FROM tickets t
            JOIN users u ON u.id = t.user_id
            ORDER BY t.created_at DESC
        `);

        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar chamados" });
    }
};