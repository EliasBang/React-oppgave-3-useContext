import { useState } from "react";
import { useContext } from "react";
import { TodoContext } from "./TodoContext";

export default function AddTodo() {
  const { addTodo } = useContext(TodoContext);
  const [input, setInput] = useState("");
  return (
    <>
      <input
        type="text"
        value={input}
        placeholder="What's the plan?"
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />
      <button
        type="button"
        className="counter"
        onClick={() => {
          addTodo(input);
          setInput("");
        }}
      >
        Legg til
      </button>
    </>
  );
}
