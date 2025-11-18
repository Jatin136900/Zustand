import { useState } from "react";
import useTodoStore from "./store";

function Todo() {
  const { todos, addTodo, removeTodo, toggleEdit, updateTodo } = useTodoStore();
  const [input, setInput] = useState("");

  function handleAdd() {
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  }

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        placeholder="Enter task..."
      />

      <button onClick={handleAdd}>Add</button>

      <div>
        {todos.map((t) => (
          <div key={t.id}>
            {t.isEditing ? (
              <input
                defaultValue={t.text}
                onKeyDown={(e) =>
                  e.key === "Enter" && updateTodo(t.id, e.target.value)
                }
              />
            ) : (
              <span>{t.text}</span>
            )}

            <div>
              <button
                onClick={() =>
                  t.isEditing
                    ? updateTodo(
                        t.id,
                        document.querySelector(`input[value='${t.text}']`)
                          ?.value || t.text
                      )
                    : toggleEdit(t.id)
                }
              >
                ✏️
              </button>

              <button onClick={() => removeTodo(t.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;
