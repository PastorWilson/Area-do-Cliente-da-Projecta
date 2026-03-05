import { useState } from "react";
import api from "../services/api";
import "../styles/login.css";

import logo from "../imgs/LOGO PROJECTA.png"

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            
            // Redirecionamento inteligente
            if (response.data.user.role === "admin") {
                window.location.href = "/admin/dashboard";
            } else {
                window.location.href = "/dashboard";
            }

        } catch {
            alert("Login inválido");
        }
    }

    return (
        <div className="login-container">
            {/* LADO IMAGEM */}
            <div className="login-banner">

                <h1>
                    Bem-vindo ao Portal do Cliente Projecta
                </h1>
            </div>

            {/* LOGIN */}
            <div className="login-box-area">
                <form className="login-box" onSubmit={handleLogin}>
                    <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "center" }}>
                        <img src={logo} alt="logo" />
                    </div>

                    <h2>Entrar</h2>
                    <p>Acesse sua área do cliente</p>

                    <input
                        type="email"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Senha"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Entrar</button>

                    <span>© Projecta Engenharia</span>
                </form>
            </div>
        </div>
    );
}