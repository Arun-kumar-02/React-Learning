import React from "react";

function Todolist({ index, task, toggleEdit, updateTaskText, deleteTask }) {
  return (
    <li>
      <span>{index + 1}.</span>{" "}
      {task.isEditing ? (
        <input
          type="text"
          value={task.text}
          onChange={(e) => updateTaskText(task.id, e.target.value)}
        />
      ) : (
        <span>{task.text}</span>
      )}
      {" - "}
      <span>{task.dateAdded}</span>{" "}
      <button onClick={() => toggleEdit(task.id)}>
        {task.isEditing ? "Save" : "Edit"}
      </button>
      <button onClick={() => deleteTask(task.id)}>Close</button>
    </li>
  );
}

export default Todolist;
