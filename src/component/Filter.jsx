import React, { useState } from 'react'

const Filter = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  // Add
  const add = () => {
    if(!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  };

  // Delete (last)
  const khatam = () => {
    if(todos.length === 0) return;
    const newTodos = [...todos];
    newTodos.pop();
    setTodos(newTodos);
  };

  // Search
  const filterTodos = todos.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Add todo"
        value={task}
        onChange={(e)=>setTask(e.target.value)}
      />

      <input
        type="text"
        placeholder="Search todo"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <button onClick={add}>Add</button>
      <button onClick={khatam}>Khatam</button>

      <ul>
        {filterTodos.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
};

export default Filter;
