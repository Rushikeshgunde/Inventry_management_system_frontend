import Sidebar from "../Layout/Sidebar";
import Navbar from "../Layout/Navbar";
import { Outlet } from "react-router-dom";
// import "./layout.css";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
