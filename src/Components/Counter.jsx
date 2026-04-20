import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const Counter = () => {
  const { allTodos } = useContext(TodoContext);

  const completed = allTodos.filter((t) => t.completed).length;
  const pending = allTodos.length - completed;

  return (
    <div className="counter">
      <p>Total: {allTodos.length}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {pending}</p>
    </div>
  );
};

export default Counter;