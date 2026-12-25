import { useState } from "react";
import { cleanTitle } from "./tasks.js";

export default function TaskItem({ task, onToggle, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save() {
    const title = cleanTitle(draft);
    if (title && title !== task.title) onRename(task.id, title);
    if (!title) setDraft(task.title); // ignore empty edits
    setEditing(false);
  }

  return (
    <li className={task.done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
        aria-label={`Mark "${task.title}" as ${task.done ? "not done" : "done"}`}
      />
      {editing ? (
        <input
          className="edit"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") {
              setDraft(task.title);
              setEditing(false);
            }
          }}
        />
      ) : (
        <span className="title" onDoubleClick={() => setEditing(true)}>{task.title}</span>
      )}
      <button className="icon" onClick={() => setEditing(true)} aria-label="Edit task">Edit</button>
      <button className="icon danger" onClick={() => onDelete(task.id)} aria-label="Delete task">Delete</button>
    </li>
  );
}
