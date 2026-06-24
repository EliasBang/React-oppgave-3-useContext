import { useContext } from "react";
import { TodoContext } from "./TodoContext";

export default function TodoList() {
  const { todos, toggleTodo, removeTodo } = useContext(TodoContext);

  return (
    <>
      {todos.map((todo) => {
        return (
          <tr key={todo.id} style={{ borderBottom: "solid #aa3bff 1px" }}>
            <th>{todo.id}</th>
            <th>{todo.text}</th>
            <th>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              ></input>
            </th>
            <th>
              <button type="button" onClick={() => removeTodo(todo.id)}>
                X
              </button>
            </th>
          </tr>
        );
      })}
    </>
  );
}
