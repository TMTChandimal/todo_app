import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./css/Dashboard.css";
import superbaseclient from "../helper/SuperbaseC.jsx";

const Dashboard = () => {

  console.log('Supabase client:', superbaseclient);

  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadTodos = async () => {
      const { data, error } = await superbaseclient
        .from('todos2')
        .select();

      if (!error) setTodos(data);
      else console.error(error);
    };

    loadTodos();
  }, []);

  const addTodo = async () => {
    const { error } = await superbaseclient
      .from('todos2')
      .insert({ title: newTodo });

    if (!error) {
      setNewTodo('');
      const { data } = await superbaseclient.from('todos2').select();
      setTodos(data);
    }
  };

  const handleLogout = () => {
    navigate("/", { replace: true });
  };


  const deleteTodo = async (id) => {
    const response = await superbaseclient
      .from('todos2')
      .delete()
      .eq('id', id);

    if (response.error) {
      console.log("Failed to delete todo");
      console.log(response.error);
    } else {
      const updatedTodos = todos.filter((todo) => {
        return todo.id !== id;
      });

      setTodos(updatedTodos);
    }
  };


  return (
    <div>
      <h2>ToDos</h2>

      <input
        id="todo-input"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a new todo"
      />

      <button id="add-todobtn" onClick={addTodo}>
        Add Todo
      </button>

      <ul id="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className='todo-item'>
            
            <span>{todo.title}</span>

            <button className='delete-btn' onClick={() => deleteTodo(todo.id)}>X</button>

          </li>
        ))}
      </ul>

      <br />
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
