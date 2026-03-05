import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Boletos from "../pages/Boletos";
import Chamados from "../pages/Chamados";
import Contrato from "../pages/Contrato";
import Config from "../pages/Config";
import TicketView from "../pages/TicketView";
import AdminTickets from "../admin/AdminTickets";

import DashboardLayout from "../components/DashboardLayout";
import PrivateRoute from "./PrivatesRoutes";
import AdminRoutes from "./AdminRoutes";
import AdminDashboard from "../admin/AdminDashboard";
import AdminUsers from "../admin/AdminUsers";
import AdminUserView from "../admin/AdminUserView";
import AdminTicketView from "../admin/AdminTicketView";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLICA */}
        <Route path="/" element={<Login />} />

        {/* PRIVADAS */}
        <Route
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/boletos" element={<Boletos />} />
          <Route path="/chamados" element={<Chamados />} />
          <Route path="/chamados/:id" element={<TicketView />} />
          <Route path="/contrato" element={<Contrato />} />
          <Route path="/config" element={<Config />} />

          {/* ADMIN */}

          <Route
            path="/admin/dashboard"
            element={
              <AdminRoutes>
                <AdminDashboard />
              </AdminRoutes>
            }
          />
          <Route
            path="/admin/usuarios"
            element={
              <AdminRoutes>
                <AdminUsers />
              </AdminRoutes>
            }
          />
          <Route
            path="/admin/chamados"
            element={
              <AdminRoutes>
                <AdminTickets />
              </AdminRoutes>
            }
          />
          
          <Route
            path="/admin/ticket/:id"
            element={
              <AdminRoutes>
                <AdminTicketView/>
              </AdminRoutes>
            }
          />
          <Route
            path="/admin/usuario/:id"
            element={
              <AdminRoutes>
                <AdminUserView />
              </AdminRoutes>
            }
          />
        </Route>


      </Routes>
    </BrowserRouter>
  );
}