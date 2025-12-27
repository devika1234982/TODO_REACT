import { useState } from "react";
import { useTodo } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { editTodo, deleteTodo } = useTodo();
  const [edit, setEdit] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleUpdate = () => {
    editTodo(todo.id, newText);
    setEdit(false);
  };

  return (
    <div className="todo-item">
      {edit ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="form-input"
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      {edit ? (
        <button className="todo-btn edit-btn" onClick={handleUpdate}>Save</button>
      ) : (
        <button className="todo-btn edit-btn" onClick={() => setEdit(true)}>Edit</button>
      )}

      <button className="todo-btn delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
    </div>
  );
}

