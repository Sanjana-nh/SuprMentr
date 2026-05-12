// 1. IMPORT REACT AND THE USESTATE HOOK
import React, { useState } from 'react';
import './App.css'; // Import our custom styles

function App() {
  // 2. STATE MANAGEMENT USING HOOKS

  // This state holds our array of task objects.
  // We initialize it with a few example tasks.
  // Each task object MUST have a unique ID for React's key prop!
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Hooks (useState)' },
    { id: 2, text: 'Build a dynamic list app' },
    { id: 3, text: 'Master state immutability' }
  ]);

  // This state holds the current value of the task input field.
  const [taskInput, setTaskInput] = useState('');

  // 3. HANDLER FUNCTIONS

  // Function to update taskInput state as the user types
  const handleInputChange = (event) => {
    // 
    setTaskInput(event.target.value); // Update input state with the field's new value
  };

  // Function to add a new task to the list
  const handleAddTask = () => {
    // Only add if input is not empty/whitespace
    if (taskInput.trim() !== '') {
      // Create a new task object with a unique ID and the input text
      const newTask = {
        id: Date.now(), // Using current timestamp as a simple unique ID
        text: taskInput
      };

      // 
      // Add the new task to our tasks array.
      // CRITICAL: Create a NEW array! We use the spread operator (...)
      // to include all existing tasks, then add the new task at the end.
      // NEVER mutates the existing state directly!
      setTasks([...tasks, newTask]);

      // Clear the input field after adding the task
      setTaskInput('');
    }
  };

  // Function to delete a specific task from the list
  const handleDeleteTask = (taskIdToDelete) => {
    // 
    // Filter out the task with the specified ID.
    // The filter method creates a NEW array containing only items
    // that pass the condition (whose ID is NOT the ID to delete).
    // NEVER mutates the existing state directly!
    const updatedTasks = tasks.filter(task => task.id !== taskIdToDelete);
    setTasks(updatedTasks); // Update the tasks state with the new filtered array
  };

  // 4. RENDER THE UI
  return (
    <div className="App">
      <header className="App-header">
        <h1>Dynamic Task List</h1>
        <p>Add and remove tasks efficiently.</p>
      </header>

      <main className="list-container">
        {/* TASK INPUT AREA */}
        <div className="add-task">
          <input
            type="text"
            // Controlled component: its value is bound to the state
            value={taskInput}
            // Event listener: calls handleInputChange when user types
            onChange={handleInputChange}
            placeholder="Add a new task..."
          />
          {/* Add button: calls handleAddTask when clicked */}
          <button onClick={handleAddTask} className="add-btn">Add Task</button>
        </div>

        {/* TASK LIST DISPLAY */}
        <ul className="task-list">
          {/* Map over the tasks array to dynamically generate list items */}
          {tasks.map((task) => (
            // 
            // For efficient rendering and item identification,
            // EACH list item MUST have a unique 'key' prop!
            <li key={task.id} className="task-item">
              <span className="task-text">{task.text}</span>
              {/* Delete button: calls handleDeleteTask with this specific task's ID */}
              {/* We use an arrow function here so that handleDeleteTask is only */}
              {/* called WHEN clicked, and receives the specific ID as an argument. */}
              <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Display message if list is empty */}
        {tasks.length === 0 && (
          <div className="empty-message">
            <p>Your task list is empty! Add a task to get started.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;