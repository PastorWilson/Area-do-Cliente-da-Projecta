import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";
import "../styles/dashboard.css";

export default function DashboardLayout() {
  
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="content">
        <Topbar />

        <div className="page">
          <Outlet />
        </div>
      </div>
    </div>
  );
}