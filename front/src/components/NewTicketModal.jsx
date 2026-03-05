import { useState, useEffect } from "react";
import api from "../services/api";

export default function NewTicketModal({ onClose, onCreate }) {
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);

  /* FECHAR COM ESC */
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await api.post(
        "/tickets",
        {
          titulo,
          categoria,
          descricao,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onCreate(response.data);

      /* LIMPAR FORM */
      setTitulo("");
      setCategoria("");
      setDescricao("");

      onClose();
    } catch (err) {
      console.error(err);
      alert("Erro ao criar chamado");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Novo Chamado</h3>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          >
            <option value="">Categoria</option>
            <option>Financeiro</option>
            <option>Suporte Técnico</option>
            <option>Atendimento</option>
          </select>

          <textarea
            placeholder="Descreva o problema..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </button>

            <button
              className="primary-btn"
              disabled={loading}
            >
              {loading ? "Abrindo..." : "Abrir Chamado"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}