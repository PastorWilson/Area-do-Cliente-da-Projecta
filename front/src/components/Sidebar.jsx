// Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
    Home,
    FileText,
    LifeBuoy,
    Settings,
    LogOut,
    ClipboardPenLine,
    ShieldCheck,
    Users
} from "lucide-react";

import "../styles/sidebar.css";

export default function Sidebar() {

    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    return (
        <div className="sidebar">
            <h2 className="logo">Projecta</h2>

            <nav className="menu">

                {user?.role === "admin" ? (
                    <>
                        <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
                            <ShieldCheck size={20} />
                            <span>Admin Dashboard</span>
                        </NavLink>

                        <NavLink to="/admin/usuarios" className={({ isActive }) => isActive ? "active" : ""}>
                            <Users size={20} />
                            <span>Usuários</span>
                        </NavLink>

                        <NavLink to="/admin/chamados" className={({ isActive }) => isActive ? "active" : ""}>
                            <LifeBuoy size={20} />
                            <span>Gerenciar Chamados</span>
                        </NavLink>
                    </>
                ) : (
                    <>
                        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
                            <Home size={20} />
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink to="/boletos" className={({ isActive }) => isActive ? "active" : ""}>
                            <FileText size={20} />
                            <span>Boletos</span>
                        </NavLink>

                        <NavLink to="/chamados" className={({ isActive }) => isActive ? "active" : ""}>
                            <LifeBuoy size={20} />
                            <span>Chamados</span>
                        </NavLink>

                        <NavLink to="/contrato" className={({ isActive }) => isActive ? "active" : ""}>
                            <ClipboardPenLine size={20} />
                            <span>Contrato</span>
                        </NavLink>

                        <NavLink to="/config" className={({ isActive }) => isActive ? "active" : ""}>
                            <Settings size={20} />
                            <span>Configurações</span>
                        </NavLink>
                    </>
                )}

                <button className="logout" onClick={handleLogout}>
                    <LogOut size={20} />
                    <span>Sair</span>
                </button>

            </nav>
        </div>
    );
}