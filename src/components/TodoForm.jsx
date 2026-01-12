import { useState } from 'react';
import { FaPlus } from "react-icons/fa";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="modern-form">
      <input 
        type="text" 
        placeholder="What needs to be done?" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" className="add-btn">
        <FaPlus />
      </button>
    </form>
  );
}

export default TodoForm;