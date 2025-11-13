import React from "react";

export default function TaskItem({ task, onDelete, onEdit, onComplete }) {
  return (
    <div className={`task-card ${task.status === "Completada" ? "completed" : ""}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
        <strong>Fecha límite:</strong> {task.dueDate || "Sin especificar"}
      </p>
      <p>
        <strong>Prioridad:</strong> {task.priority}
      </p>
      <p>
        <strong>Estado:</strong> {task.status}
      </p>

      <div className="task-actions">
        <button className="edit" onClick={() => onEdit({ ...task, title: prompt("Nuevo título:", task.title) })}>
          <i className="fa-solid fa-pen"></i> Editar
        </button>
        <button className="delete" onClick={() => onDelete(task.id)}>
          <i className="fa-solid fa-trash"></i> Eliminar
        </button>
        {task.status !== "Completada" && (
          <button className="complete" onClick={() => onComplete(task.id)}>
            <i className="fa-solid fa-circle-check"></i> Completar
          </button>
        )}
      </div>
    </div>
  );
}
