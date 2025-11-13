import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import "../styles.css";

/* Helper: safe storage key per user */
const safeKey = (email) => `mt_tasks_${(email || "guest").replace(/[^a-z0-9@._-]/gi, "")}`;

const EMPTY = () => ({
  id: null,
  title: "",
  description: "",
  due: "",
  priority: "Media",
  category: "",
  status: "Pendiente",
  tags: "",
});

export default function Dashboard({ user, onLogout }) {
  const STORAGE = useMemo(() => safeKey(user), [user]);

  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("Todas");
  const [filterPriority, setFilterPriority] = useState("Todas");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY());

  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  // load tasks + theme
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTasks(parsed);
      }
    } catch (e) {
      console.warn("Error loading tasks:", e);
    }
    // apply theme to body
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [STORAGE]);

  // persist tasks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(tasks));
    } catch (e) {
      console.warn("Error saving tasks:", e);
    }
  }, [tasks, STORAGE]);

  // theme persist
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  // stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "Completada").length,
    pending: tasks.filter((t) => t.status !== "Completada").length,
  };

  // derived visible tasks by search/filter
  const visible = tasks.filter((t) => {
    const q = query.trim().toLowerCase();
    if (q) {
      const inText =
        t.title.toLowerCase().includes(q) ||
        (t.description || "").toLowerCase().includes(q) ||
        (t.tags || "").toLowerCase().includes(q) ||
        (t.category || "").toLowerCase().includes(q);
      if (!inText) return false;
    }
    if (filterStatus !== "Todas") {
      if (filterStatus === "Pendiente" && t.status === "Completada") return false;
      if (filterStatus === "Completada" && t.status !== "Completada") return false;
    }
    if (filterPriority !== "Todas" && t.priority !== filterPriority) return false;
    return true;
  });

  /* CRUD */
  function openCreate() {
    setEditingId(null);
    setForm(EMPTY());
    setShowModal(true);
  }

  function openEdit(id) {
    const t = tasks.find((x) => x.id === id);
    if (!t) return;
    setEditingId(id);
    setForm({ ...t });
    setShowModal(true);
  }

  function saveTask(e) {
    e && e.preventDefault();
    if (!form.title.trim()) return alert("Título requerido");
    if (!form.due) return alert("Fecha límite requerida");
    if (editingId) {
      setTasks((s) => s.map((x) => (x.id === editingId ? { ...form, id: editingId } : x)));
    } else {
      setTasks((s) => [{ ...form, id: Date.now() }, ...s]);
    }
    setShowModal(false);
    setForm(EMPTY());
    setEditingId(null);
  }

  function removeTask(id) {
    if (!window.confirm("Eliminar tarea?")) return;
    setTasks((s) => s.filter((x) => x.id !== id));
  }

  function toggleStatus(id) {
    setTasks((s) => s.map((x) => (x.id === id ? { ...x, status: x.status === "Completada" ? "Pendiente" : "Completada" } : x)));
  }

  return (
    <div className="mt-app-shell">
      <Sidebar stats={stats} onLogout={onLogout} theme={theme} toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />

      <main className="mt-main">
        <div className="mt-topbar">
          <div>
            <h1 className="mt-title-main">Mis Tareas</h1>
            <p className="mt-sub">Usuario: <strong>{user}</strong></p>
          </div>

          <div className="mt-controls">
            <input className="mt-search" placeholder="Buscar tareas (título, descripción, etiquetas)..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="mt-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option>Todas</option>
              <option>Pendiente</option>
              <option>Completada</option>
            </select>
            <select className="mt-select" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
              <option>Todas</option>
              <option>Alta</option>
              <option>Media</option>
              <option>Baja</option>
            </select>
            <button className="mt-btn-primary" onClick={openCreate}>+ Nueva tarea</button>
          </div>
        </div>

        <section className="mt-stats-row">
          <div className="mt-stat-card">
            <div className="mt-stat-label">Pendientes</div>
            <div className="mt-stat-number">{stats.pending}</div>
          </div>
          <div className="mt-stat-card">
            <div className="mt-stat-label">Completadas</div>
            <div className="mt-stat-number">{stats.completed}</div>
          </div>
          <div className="mt-stat-card">
            <div className="mt-stat-label">Total</div>
            <div className="mt-stat-number">{stats.total}</div>
          </div>
        </section>

        <section className="mt-tasks-area">
          <AnimatePresence>
            {visible.length === 0 ? (
              <motion.div className="mt-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mt-empty-ico">✨</div>
                <p>No hay tareas que coincidan.</p>
                <button className="mt-btn-ghost" onClick={openCreate}>Crear tarea</button>
              </motion.div>
            ) : (
              <div className="mt-tasks-grid">
                {visible.map((t) => (
                  <motion.article
                    key={t.id}
                    className={`mt-task-card ${t.status === "Completada" ? "done" : ""}`}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mt-task-head">
                      <div>
                        <h3 className="mt-task-title">{t.title}</h3>
                        <div className="mt-task-meta">
                          <span className={`mt-badge priority-${t.priority.toLowerCase()}`}>{t.priority}</span>
                          {t.category && <span className="mt-muted">· {t.category}</span>}
                          {t.tags && <span className="mt-tag">#{t.tags.split(",")[0].trim()}</span>}
                        </div>
                      </div>

                      <div className="mt-task-actions">
                        <button 
                          className="mt-btn-small complete" 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStatus(t.id);
                          }}
                        >
                          {t.status === "Completada" ? "Reabrir" : "Completar"}
                        </button>
                        <button 
                          className="mt-btn-small edit" 
                          onClick={(e) => {
                            e.stopPropagation();
                            openEdit(t.id);
                          }}
                        >
                          Editar
                        </button>
                        <button 
                          className="mt-btn-small danger" 
                          onClick={(e) => {
                            e.stopPropagation();
                            removeTask(t.id);
                          }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>

                    <p className="mt-task-desc">{t.description || "—"}</p>

                    <div className="mt-task-footer">
                      <div className="mt-muted">📅 {t.due}</div>
                      <div className="mt-muted">Estado: {t.status}</div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            className="mt-modal-overlay" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowModal(false);
                setEditingId(null);
                setForm(EMPTY());
              }
            }}
          >
            <motion.form 
              className="mt-modal-card" 
              initial={{ scale: 0.98, y: 8 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.98, opacity: 0 }} 
              onSubmit={saveTask}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mt-modal-head">
                <h3>{editingId ? "Editar tarea" : "Nueva tarea"}</h3>
                <button type="button" className="mt-close" onClick={() => { setShowModal(false); setEditingId(null); setForm(EMPTY()); }}>✕</button>
              </div>

              <input required placeholder="Título" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} />
              <textarea placeholder="Descripción" value={form.description} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} />

              <div className="mt-modal-row">
                <input required type="date" value={form.due} onChange={(e) => setForm((s) => ({ ...s, due: e.target.value }))} />
                <select value={form.priority} onChange={(e) => setForm((s) => ({ ...s, priority: e.target.value }))}>
                  <option>Alta</option>
                  <option>Media</option>
                  <option>Baja</option>
                </select>
              </div>

              <div className="mt-modal-row">
                <input placeholder="Categoría" value={form.category} onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))} />
                <input placeholder="Etiquetas (coma,separadas)" value={form.tags} onChange={(e) => setForm((s) => ({ ...s, tags: e.target.value }))} />
              </div>

              <div className="mt-modal-actions">
                <button type="submit" className="mt-btn-primary">{editingId ? "Guardar cambios" : "Guardar tarea"}</button>
                <button type="button" className="mt-btn-ghost" onClick={() => { setShowModal(false); setEditingId(null); setForm(EMPTY()); }}>Cancelar</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
