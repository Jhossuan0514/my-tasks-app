import React from "react";
import { motion } from "framer-motion";
import "../styles.css";

export default function Sidebar({ stats = {}, theme = "dark", toggleTheme = () => {}, onLogout = () => {} }) {
  return (
    <motion.aside
      className="mt-sidebar"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <div className="mt-side-top">
        <div className="mt-brand">
          <div className="mt-mark">MT</div>
          <div className="mt-title">
            My<span>Tasks</span>
          </div>
        </div>

        <nav className="mt-nav" aria-label="Main navigation">
          <button className="mt-nav-item active">🏠 Inicio</button>
        </nav>
      </div>

      <div className="mt-side-bottom">
        <div className="mt-stats">
          <div className="mt-stat">
            <div className="mt-stat-num">{stats.pending ?? 0}</div>
            <div className="mt-stat-label">Pendientes</div>
          </div>
          <div className="mt-stat">
            <div className="mt-stat-num">{stats.completed ?? 0}</div>
            <div className="mt-stat-label">Completadas</div>
          </div>
          <div className="mt-stat">
            <div className="mt-stat-num">{stats.total ?? 0}</div>
            <div className="mt-stat-label">Total</div>
          </div>
        </div>

        <div className="mt-actions">
          <button className="mt-btn-ghost" onClick={toggleTheme} aria-live="polite">
            {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
          </button>

          <button
            className="mt-btn-danger"
            onClick={() => {
              if (window.confirm("¿Cerrar sesión?")) onLogout();
            }}
          >
            🚪 Cerrar sesión
          </button>
        </div>

        <div className="mt-copyright">© {new Date().getFullYear()} MyTasks</div>
      </div>
    </motion.aside>
  );
}
