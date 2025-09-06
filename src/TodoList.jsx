import { useState } from "react";
import "./App.css";
export default function TodoList() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  function addTask() {
    if (input) {
      setList([...list, input]);
      setInput("");
    }
  }
  function deleteTask(index) {
    const newTasks = list.filter((_, i) => i !== index);
    setList(newTasks);
  }
  return (
    <div className="card-container ">
      <h1>To-Do List</h1>

      {/* Input + Add button beside each other */}
      <div className="input-row">
        <input
          className="inputsection"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
        />
        <button className="addbutton" onClick={addTask}>
          Add
        </button>
      </div>

      {/* Task List */}
      <ul>
        {list.map((task, index) => (
          <li key={index}>
            {task}
            <button className="removebutton" onClick={() => deleteTask(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
