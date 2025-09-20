import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ConfirmEmail from "./pages/ConfirmEmail";
import { useAuth } from "./store/useAuth";

export default function App() {
  const user = useAuth();
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <nav className="mb-6 flex gap-4">
        {user.user && <Link to="/">Home</Link>}
        {!user.user && (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        )}
        {user.user && <Link to="/dashboard">Dashboard</Link>}
      </nav>

      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <Routes>
          <Route path="/" element={<div>Welcome — use Register/Login</div>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/confirm-email" element={<ConfirmEmail />} />
        </Routes>
      </div>
    </div>
  );
}
