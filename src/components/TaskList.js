import React from "react";
import "./TaskManager.css";

export default function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No hay tareas pendientes 🎉</p>
      ) : (
        tasks.map((task, index) => (
          <div
            key={index}
            className={`task-item ${task.completed ? "completed" : ""}`}
          >
            <span onClick={() => toggleComplete(index)}>{task.text}</span>
            <div className="task-actions">
              <button onClick={() => toggleComplete(index)}>
                {task.completed ? "Desmarcar" : "Completar"}
              </button>
              <button onClick={() => deleteTask(index)} className="delete-btn">
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
