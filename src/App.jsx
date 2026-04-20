import { TodoProvider } from "./context/TodoContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Filter from "./components/Filter";
import Counter from "./components/Counter";
import "./index.css";

function App() {
  return (
    <TodoProvider>
      <div className="container">
        <h1>Todo Manager</h1>
        <TodoInput />
        <Filter />
        <Counter />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;