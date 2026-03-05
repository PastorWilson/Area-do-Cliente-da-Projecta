import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/adminTicketView.css";

export default function AdminTicketView() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [mensagens, setMensagens] = useState([]);
  const [novaMensagem, setNovaMensagem] = useState("");
  const [loading, setLoading] = useState(true);

  const chatEndRef = useRef(null);

  async function carregarTicket() {
    try {
      const response = await api.get(`/admin/tickets/${id}`);

      setTicket(response.data.ticket);
      setMensagens(response.data.mensagens || []);
    } catch (error) {
      console.error("Erro ao carregar ticket:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarTicket();
  }, [id]);

  // scroll automático
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens]);

  async function enviarMensagem() {
    if (!novaMensagem.trim()) return;

    try {
      await api.post(`/admin/tickets/${id}/responder`, {
        mensagem: novaMensagem
      });

      // adiciona mensagem localmente
      setMensagens(prev => [
        ...prev,
        {
          id: Date.now(),
          name: "Admin",
          message: novaMensagem,
          is_admin: 1,
          created_at: new Date()
        }
      ]);

      setNovaMensagem("");

    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    }
  }

  if (loading) return <p className="loading">Carregando...</p>;
  if (!ticket) return <p>Ticket não encontrado</p>;

  return (
    <div className="ticket-container">

      <h2 className="ticket-title">{ticket.titulo}</h2>

      <div className="chat-box">
        {mensagens.map((m) => (
          <div
            key={m.id}
            className={`message ${
              m.is_admin ? "admin-message" : "client-message"
            }`}
          >
            <span className="message-user">{m.name}</span>
            <p>{m.message}</p>

            <span className="message-date">
              {new Date(m.created_at).toLocaleString("pt-BR")}
            </span>
          </div>
        ))}

        <div ref={chatEndRef} />
      </div>

      <div className="chat-input">
        <textarea
          value={novaMensagem}
          onChange={(e) => setNovaMensagem(e.target.value)}
          placeholder="Digite sua resposta..."
        />

        <button onClick={enviarMensagem}>
          Enviar
        </button>
      </div>

    </div>
  );
}