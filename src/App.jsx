import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout"
import KPICards from "./components/common/dashboard/KPICards";

import Dashboard from "./pages/Dashboard";
import Product from "./pages/Product";
import Suppliers from "./pages/Suppliers";
import Stock from "./pages/Stock";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      {/* Protected / Dashboard Layout */}
      <Route path="/" element={<MainLayout />}>
        {/* Default page when "/" opens */}
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Product/>} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/stock" element={<Stock />} />
        <Route path="/settings" element={<Settings/> } />
      </Route>

      {/* Auth pages (NO sidebar/navbar) */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
