import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import FilterButtons from "./components/FilterButtons";
import { FaCalendarCheck } from "react-icons/fa"; // Importing an icon
import "./App.css";

function App() {
  // Initialize state from LocalStorage if available
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState("all");

  // Save to LocalStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: new Date().toLocaleDateString(), // Added date for realism
    };
    setTodos([newTodo, ...todos]); // Add new items to the TOP
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const getFilteredTodos = () => {
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    if (filter === "pending") return todos.filter((todo) => !todo.completed);
    return todos;
  };

  return (
    <div className="app-background">
      <div className="glass-container">
        <header>
          <h1>
            <FaCalendarCheck /> Task Master
          </h1>
          {/* Update this line below: */}
          <p>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
        </header>

        <TodoForm addTodo={addTodo} />
        <FilterButtons currentFilter={filter} setFilter={setFilter} />

        <div className="todo-list">
          {getFilteredTodos().length === 0 ? (
            <div className="empty-state">
              <p>No tasks found. Time to relax! ☕</p>
            </div>
          ) : (
            getFilteredTodos().map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggleComplete={toggleComplete}
                deleteTodo={deleteTodo}
              />
            ))
          )}
        </div>

        <div className="status-bar">
          {todos.filter((t) => !t.completed).length} tasks pending
        </div>
      </div>
    </div>
  );
}

export default App;
