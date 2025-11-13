import React, { useEffect, useState } from "react";
import SplashScreen from "./components/SplashScreen";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

/*
 Flow:
  - Splash (2s) -> Login (or auto-login if user in localStorage) -> Dashboard
*/
export default function App() {
  const [phase, setPhase] = useState("splash"); // splash | auth | dashboard
  const [user, setUser] = useState(() => localStorage.getItem("mt_user") || null);

  useEffect(() => {
    if (user) {
      setPhase("dashboard");
      return;
    }
    const t = setTimeout(() => setPhase("auth"), 1600);
    return () => clearTimeout(t);
  }, [user]);

  function handleLogin(email) {
    localStorage.setItem("mt_user", email);
    setUser(email);
    setPhase("dashboard");
  }

  function handleLogout() {
    localStorage.removeItem("mt_user");
    setUser(null);
    setPhase("auth");
  }

  return (
    <>
      {phase === "splash" && <SplashScreen />}
      {phase === "auth" && !user && <Login onLogin={handleLogin} />}
      {phase === "dashboard" && user && <Dashboard user={user} onLogout={handleLogout} />}
    </>
  );
}
