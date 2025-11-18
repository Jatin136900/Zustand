import { create } from "zustand";

const useTodoStore = create((set) => ({
  todos: [],

  addTodo: (text) =>
    set((state) => {
      if (!text.trim()) return state;
      return {
        todos: [...state.todos, { text, id: Date.now(), isEditing: false }],
      };
    }),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),

  toggleEdit: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, isEditing: !t.isEditing } : t
      ),
    })),

  updateTodo: (id, newText) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t
      ),
    })),
}));

export default useTodoStore;
