import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/ticketView.css"

export default function TicketView() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    loadTicket();
  }, []);

  async function loadTicket() {
    const token = localStorage.getItem("token");

    const response = await api.get(`/tickets/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setTicket(response.data.ticket);
    setMessages(response.data.messages);
  }

  async function sendMessage(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await api.post(
      "/tickets/message",
      {
        ticket_id: id,
        message: newMessage
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setNewMessage("");
    loadTicket();
  }

  if (!ticket) return <p>Carregando...</p>;

  return (
    <div className="ticket-container">
      <h2>{ticket.titulo}</h2>
      <span className={`status-badge ${ticket.status}`}>
        {ticket.status}
      </span>

      <div className="chat-box">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.is_admin ? "admin" : "client"}`}
          >
            {msg.message}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="message-form">
        <input
          type="text"
          placeholder="Digite sua mensagem..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          required
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}