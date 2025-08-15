import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todolist from './component/Todolist'

function App() {
const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);
  const inputRef = useRef();

  // Add a task
  const addTask = () => {
    if (inputValue.trim() === "") return;

    const newTask = {
      id: tasks.length + 1,
      text: inputValue,
      dateAdded: new Date().toLocaleString(),
      isEditing: false,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  // Toggle editing for a task
  const toggleEdit = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isEditing: !task.isEditing } : task
    ));
  };

  // Update task text
  const updateTaskText = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div>
      <h2>To-Do List</h2>

      {/* Input Field & Add Button */}
      <input
        type="text"
        placeholder="Enter a task"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask}>Add</button>

      {/* Task List */}
      <ul>
        {tasks.map((task, index) => (
          <Todolist
            key={task.id}
            index={index}
            task={task}
            toggleEdit={toggleEdit}
            updateTaskText={updateTaskText}
            deleteTask={deleteTask}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
