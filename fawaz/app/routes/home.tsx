import { useState } from "react";

export default function Index() {
  // This stores our list of tasks
  const [tasks, setTasks] = useState<string[]>([]);

  // This stores what the user is currently typing
  const [inputValue, setInputValue] = useState("");

  // This runs when the user clicks "Add Task"
  function addTask() {
    if (inputValue.trim() === "") return; // Don't add empty tasks
    setTasks([...tasks, inputValue]);     // Add new task to the list
    setInputValue("");                    // Clear the input box
  }

  // This removes a task when you click "Delete"
  function deleteTask(index: number) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial" }}>
      <h1>Fawaz's To-Do List</h1>

      {/* Input area */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />
        <button onClick={addTask} style={{ padding: "10px 20px", fontSize: "16px" }}>
          Add Task
        </button>
      </div>

      {/* Task list */}
      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px",
                marginBottom: "8px",
                background: "#f0f0f0",
                borderRadius: "8px",
              }}
            >
              <span>{task}</span>
              <button
                onClick={() => deleteTask(index)}
                style={{ background: "red", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}