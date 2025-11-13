import React, { useState } from "react";
import "../App.css";

export default function TaskApp({ username, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    date: "",
    priority: "Media",
    completed: false,
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  };

  const addOrUpdateTask = () => {
    if (!newTask.title || !newTask.description) return;
    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = newTask;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }
    setNewTask({
      title: "",
      description: "",
      date: "",
      priority: "Media",
      completed: false,
    });
  };

  const toggleCompleted = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const editTask = (index) => {
    setNewTask(tasks[index]);
    setEditIndex(index);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="task-app">
      <header className="header">
        <h1>👋 Hola, {username}</h1>
        <button className="btn-logout" onClick={onLogout}>
          Cerrar sesión
        </button>
      </header>

      <div className="task-form">
        <h2>{editIndex !== null ? "Editar tarea" : "Agregar tarea"}</h2>
        <input
          name="title"
          placeholder="Título de la tarea"
          value={newTask.title}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Descripción de la tarea"
          value={newTask.description}
          onChange={handleChange}
        ></textarea>
        <input
          type="date"
          name="date"
          value={newTask.date}
          onChange={handleChange}
        />
        <select name="priority" value={newTask.priority} onChange={handleChange}>
          <option>Alta</option>
          <option>Media</option>
          <option>Baja</option>
        </select>
        <button className="btn-add" onClick={addOrUpdateTask}>
          {editIndex !== null ? "Actualizar" : "Agregar"}
        </button>
      </div>

      <div className="task-list">
        {tasks.map((task, i) => (
          <div className={`task-card ${task.completed ? "done" : ""}`} key={i}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p><b>Vence:</b> {task.date}</p>
            <p><b>Prioridad:</b> {task.priority}</p>
            <div className="task-actions">
              <button onClick={() => toggleCompleted(i)} className="btn-done">
                {task.completed ? "Reabrir" : "Completar"}
              </button>
              <button onClick={() => editTask(i)} className="btn-edit">Editar</button>
              <button onClick={() => deleteTask(i)} className="btn-delete">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
