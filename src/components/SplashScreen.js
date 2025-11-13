import React, { useEffect } from "react";

export default function SplashScreen() {
  useEffect(() => {
    // simple accessibility: focus body so screen readers read content after splash
    document.title = "MyTasks — Cargando…";
  }, []);

  return (
    <div className="splash-root" role="img" aria-label="Pantalla de bienvenida">
      <div className="splash-card">
        <div className="splash-logo">My<span>Tasks</span></div>
        <div className="splash-tag">Organiza — Prioriza — Avanza</div>
        <div className="splash-bar" aria-hidden />
      </div>
    </div>
  );
}
