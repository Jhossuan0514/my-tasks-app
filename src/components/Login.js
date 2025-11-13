import React, { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) onLogin(email);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="app-title">MyTasks</h1>
        <p className="subtitle">Organiza tu día con estilo ✨</p>

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-login">
            Iniciar sesión
          </button>
        </form>

        <p className="note">Tus datos se guardan localmente (localStorage)</p>
      </div>
    </div>
  );
}
