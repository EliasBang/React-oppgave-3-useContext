import { useState } from "react";
import { TodoContext } from "./TodoContext";

let idCounter = 0;

export default function TodoProvider({ children }) {
  const [todos, setTodos] = useState([
    { id: idCounter, text: "Lage flere todo entries", done: false },
  ]);

  const addTodo = (text) => {
    idCounter++;
    setTodos((prev) => [...prev, { id: idCounter, text: text, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) return { ...todo, done: !todo.done };
        return { ...todo };
      }),
    );
  };

  const removeTodo = (id) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== id;
      }),
    );
  };
  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, removeTodo }}>
      {children}
    </TodoContext.Provider>
  );
}
