import { useLocation, useNavigate } from "react-router-dom";
import {LayoutDashboard,Package,Truck,ClipboardList,Settings,LogOut,Boxes,BarChart3 } from "lucide-react";
import "../../style/App.css";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <h2 className="logo">
        <Boxes className="icon" size={28} color="#25b386" />
        <BarChart3 className="icon" size={28} color="#ffffff" />
      </h2>

      <nav>
    <button
        className={`sidebar-link ${isActive("/dashboard")? "active":""}`}
         onClick={() => navigate("/dashboard")}
         >
          <LayoutDashboard className="icon" />
         <span>Dashboard</span>
    </button>

    <button className={`sidebar-link ${isActive("/products")? "active":""}`}
     onClick={() => navigate("/products")}>
      <Package className="icon" />
      <span>Products</span>
    </button>

    <button className={`sidebar-link ${isActive("/suppliers")? "active":""}`}
     onClick={() => navigate("/suppliers")}>
      <Truck className="icon" />
      <span>Suppliers</span>
    </button>

    <button className={`sidebar-link ${isActive("/stock")? "active":""}`}
     onClick={() => navigate("/stock")}>
      <ClipboardList className="icon" />
      <span>Stock History</span>
    </button>

    <button className={`sidebar-link ${isActive("/settings")? "active":""}`}
     onClick={() => navigate("/settings")}>
      <Settings className="icon" />
      <span>Settings</span>
    </button>
      </nav>

      <button
        className="logout"
        onClick={() => navigate("/login")}
      >
        <LogOut className="icon" />
        <span>Logout</span>
    
      </button>
    </aside>
  );
}
