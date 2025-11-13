import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Register({ onRegister }) {
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Usuario registrado correctamente");
    onRegister();
  };

  return (
    <div className="container">
      <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2>Crear Cuenta</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre de usuario" value={user} onChange={(e) => setUser(e.target.value)} />
          <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Contraseña" value={pass} onChange={(e) => setPass(e.target.value)} />
          <button type="submit">Registrar</button>
        </form>
      </motion.div>
    </div>
  );
}
