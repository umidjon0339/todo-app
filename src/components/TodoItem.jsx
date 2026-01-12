
import { FaTrashAlt } from "react-icons/fa";

function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <div className={`modern-item ${todo.completed ? 'completed' : ''}`}>
      <div className="item-left" onClick={() => toggleComplete(todo.id)}>
        <div className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}></div>
        <div className="text-content">
          <span className="task-text">{todo.text}</span>
          <span className="date-text">{todo.createdAt}</span>
        </div>
      </div>
      
      <button 
        className="icon-btn delete" 
        onClick={(e) => {
          e.stopPropagation();
          deleteTodo(todo.id);
        }}
      >
        <FaTrashAlt />
      </button>
    </div>
  );
}

export default TodoItem;