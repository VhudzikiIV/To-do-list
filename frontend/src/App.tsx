import React, { useState, useEffect } from 'react';
//useState i shumisa milayo ya react uri ikone u ita zwithu zwi shume zwavhudi
//useEffect i shumisa milayo ya react u jia zwithu musi zwithu zwi tshi cou bva kha server
import { Todo } from './types/todo';
import { getTodos, createTodo, updateTodo, deleteTodo } from './service/api';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

//rfc ivhudza ts uri huco shumisa luambo lufhio
const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const todosData = await getTodos();
      setTodos(todosData);
    } catch (error) {
      console.error('Error loading todos:', error);
      alert('Backend server not running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (text: string) => {
    try {
      const newTodo = await createTodo(text);
      setTodos(prev => [...prev, newTodo]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleToggleTodo = async (id: number) => {
    try {
      const todo = todos.find(t => t.id === id);
      if (todo) {
        const updatedTodo = await updateTodo(id, { completed: !todo.completed });
        setTodos(prev => prev.map(t => t.id === id ? updatedTodo : t));
      }
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <div className="header">
        <h1>To do Web</h1>
        <p>Get things done</p>
      </div>
      <div className="main-content">
        <AddTodo onAdd={handleAddTodo} />
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </div>
    </div>
  );
};

export default App;