import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const Filter = () => {
  const { setFilter } = useContext(TodoContext);

  return (
    <div className="filters">
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("pending")}>Pending</button>
    </div>
  );
};

export default Filter;