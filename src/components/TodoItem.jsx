// TodoItem.jsx
import React from 'react';

function TodoItem({ todo, toggleComplete, deleteTodo }) {
  const getEmoji = () => {
    if (todo.completed) return '✅';
    if (todo.text.toLowerCase().includes('urgent') || todo.text.includes('!')) return '🚨';
    if (todo.text.toLowerCase().includes('buy') || todo.text.toLowerCase().includes('shop')) return '🛒';
    if (todo.text.toLowerCase().includes('call') || todo.text.toLowerCase().includes('meet')) return '📞';
    if (todo.text.toLowerCase().includes('email') || todo.text.toLowerCase().includes('mail')) return '📧';
    return '📝';
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
      />
      <span 
        style={{ 
          fontSize: '22px', 
          minWidth: '30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {getEmoji()}
      </span>
      <span className="todo-text">{todo.text}</span>
      <button 
        onClick={() => deleteTodo(todo.id)} 
        className="delete-button"
        aria-label="Delete task"
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;