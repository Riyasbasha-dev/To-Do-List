import React, { useState } from "react";

function TodoApp() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")
  const [editIndex, setEditIndex] = useState(null)

  const addTask = () => {
    if (newTask.trim() == "") return;
    setTasks([...tasks, newTask])
    setNewTask("")
  }
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks)
  }
  const editTask = (index) => {
    setNewTask(tasks[index]);
    setEditIndex(index);
  }
  const updateTask = () => {
    const updatedTasks = tasks.map((task, i) =>
      i === editIndex ? newTask : task
    )
    setTasks(updatedTasks)
    setNewTask("")
    setEditIndex(null)
  };

  return (
   <div> 
    <div className="todoapp">
      <h2 className="head">My ToDo List</h2></div>
      
     <div className="box"> 
      <input 
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter task..."
      />

      {editIndex !== null ? (
        <button className="update" onClick={updateTask}>Update</button>
      ) : (
        <button className="add" onClick={addTask}>Add</button>
      )}

      <ul >
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button className="edit" onClick={() => editTask(index)}>Edit</button>
            <button className="delete" onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default TodoApp;