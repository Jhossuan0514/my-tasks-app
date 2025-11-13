import React from "react";
import "./TaskManager.css";

const TaskCard = ({ task, onComplete, onEdit, onDelete }) => {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-info">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <p className="task-meta">
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className="status">
            {task.completed ? "✅ Completada" : "⏳ Pendiente"}
          </span>
        </p>
      </div>

      <div className="task-buttons">
        <button
          className="btn complete"
          onClick={() => onComplete(task.id)}
        >
          {task.completed ? "Desmarcar" : "Completar"}
        </button>
        <button className="btn edit" onClick={() => onEdit(task)}>
          Editar
        </button>
        <button className="btn delete" onClick={() => onDelete(task.id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
