import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

export default function AdminClientes() {

    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        async function carregarClientes() {
            try {
                const response = await api.get("/admin/usuarios", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                setClientes(response.data);
            } catch (error) {
                console.error("Erro ao carregar clientes:", error);
            } finally {
                setLoading(false);
            }
        }

        carregarClientes();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Lista de Clientes</h2>

            {loading ? (
                <p>Carregando...</p>
            ) : (
                <table width="100%" border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>CPF</th>
                            <th>Status</th>
                            <th>Plano</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clientes.map((cliente) => (
                            <tr
                                key={cliente.id}
                                onClick={() => navigate(`/admin/usuario/${cliente.id}`)}
                                style={{ cursor: "pointer" }}
                            >
                                <td>{cliente.name}</td>
                                <td>{cliente.email}</td>
                                <td>{cliente.cpf || "-"}</td>
                                <td>{cliente.status || "-"}</td>
                                <td>{cliente.plano || "-"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}