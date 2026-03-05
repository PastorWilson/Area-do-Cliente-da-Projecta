import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AdminUserView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [cliente, setCliente] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        async function carregarDados() {
            try {
                const headers = {
                    Authorization: `Bearer ${token}`
                };

                const [clienteRes, ticketRes] = await Promise.all([
                    api.get(`/admin/usuarios/${id}`, { headers }),
                    api.get(`/admin/usuarios/${id}/tickets`, { headers })
                ]);

                setCliente(clienteRes.data);
                setTickets(ticketRes.data || []);

            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        }

        carregarDados();
    }, [id]);


    if (loading) return <p style={{ padding: 20 }}>Carregando...</p>;

    if (!cliente) return <p style={{ padding: 20 }}>Cliente não encontrado.</p>;

    return (
        <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "18px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            border: "1px solid #f0f0f0",
            marginBottom: "30px"
        }}>

            <button onClick={() => navigate(-1)}>⬅ Voltar</button>

            <h2>Detalhes do Cliente</h2>

            <p><strong>Nome:</strong> {cliente.name || "-"}</p>
            <p><strong>Email:</strong> {cliente.email || "-"}</p>
            <p><strong>CPF:</strong> {cliente.cpf || "-"}</p>
            <p><strong>Status:</strong> {cliente.status || "-"}</p>
            <p><strong>Plano:</strong> {cliente.plano || "-"}</p>

            <p>
                <strong>Data de criação:</strong>{" "}
                {cliente.createdAt
                    ? new Date(cliente.createdAt).toLocaleDateString("pt-BR")
                    : "-"}
            </p>

            <hr />



            <div>
                <h3>Tickets do Cliente</h3>

                {tickets.length === 0 && <p>Nenhum ticket encontrado.</p>}

                <ul>
                    {tickets.map(ticket => (
                        <li key={ticket.id}>
                            <strong>{ticket.titulo}</strong> — {ticket.status}

                            <button
                                style={{ marginLeft: 10 }}
                                onClick={() => navigate(`/admin/ticket/${ticket.id}`)}
                            >
                                Ver ticket
                            </button>
                        </li>
                    ))}
                </ul>

            </div>
        </div>
    );
}