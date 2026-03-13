// TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, toggleComplete, deleteTodo }) {
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="todo-list-empty">
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>📝</div>
            <div style={{ fontWeight: '600', fontSize: '1.2rem', marginBottom: '5px' }}>
              Your todo list is empty
            </div>
            <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
              Add your first task using the form above
            </div>
          </div>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleComplete={toggleComplete}
              deleteTodo={deleteTodo}
            />
          ))
        )}
      </div>
      
      {todos.length > 0 && (
        <div className="stats-bar">
          <div className="stats-item">
            <span className="stats-value">{totalCount}</span>
            <span>Total Tasks</span>
          </div>
          <div className="stats-item">
            <span className="stats-value">{completedCount}</span>
            <span>Completed</span>
          </div>
          <div className="stats-item">
            <span className="stats-value">{progress}%</span>
            <span>Progress</span>
          </div>
        </div>
      )}
    </>
  );
}

export default TodoList;