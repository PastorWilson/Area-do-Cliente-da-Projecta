import { useState, useEffect } from "react";
import NewTicketModal from "../components/NewTicketModal";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/chamados.css"



export default function Chamados() {
    const [modalOpen, setModalOpen] = useState(false);
    const navigate = useNavigate();
    const [chamados, setChamados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ===============================
    // Carregar chamados
    // ===============================
    useEffect(() => {
        async function loadTickets() {
            try {
                const token = localStorage.getItem("token");

                const response = await api.get("/tickets", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setChamados(response.data);
            } catch (err) {
                console.error("Erro ao carregar chamados:", err);
                setError("Erro ao carregar chamados.");
            } finally {
                setLoading(false);
            }
        }

        loadTickets();
    }, []);

    // ===============================
    // Adicionar novo chamado na lista
    // ===============================
    function addChamado(novoChamado) {
        setChamados((prev) => [novoChamado, ...prev]);
    }

    // ===============================
    // Estilização de status
    // ===============================
    function getStatusClass(status) {
        switch (status?.toLowerCase()) {
            case "aberto":
                return "status-open";
            case "andamento":
                return "status-progress";
            case "fechado":
                return "status-closed";
            default:
                return "";
        }
    }

    // ===============================
    // Formatar data
    // ===============================
    function formatDate(date) {
        console.log(date)
        if (!date) return "-";
        return new Date(date).toLocaleDateString("pt-BR");
    }

    return (
        <>
            <div className="page-header">
                <h2 className="page-title">Chamados</h2>

                <button
                    className="primary-btn"
                    onClick={() => setModalOpen(true)}
                >
                    + Novo Chamado
                </button>
            </div>

            <div className="table-card">

                {loading && <p className="loading">Carregando chamados...</p>}

                {error && <p className="error">{error}</p>}

                {!loading && chamados.length === 0 && (
                    <p className="empty-state">
                        Nenhum chamado aberto ainda.
                    </p>
                )}

                {!loading && chamados.length > 0 && (
                    <table>
                        <thead>
                            <tr>
                                <th>Título</th>
                                <th>Data</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {chamados.map((c) => (
                                <tr key={c.id} onClick={() => navigate(`/chamados/${c.id}`)} style={{ cursor: "pointer" }} >
                                    <td>{c.titulo}</td>
                                    <td>{formatDate(c.created_at)}</td>

                                    <td>
                                        <span className={`status ${getStatusClass(c.status)}`}>
                                            {c.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {modalOpen && (
                <NewTicketModal
                    onClose={() => setModalOpen(false)}
                    onCreate={(novoChamado) => {
                        addChamado(novoChamado);
                        setModalOpen(false);
                    }}
                />
            )}
        </>
    );
}