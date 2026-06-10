import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import "./App.css";

function App() {
  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("kanban-columns");
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("kanban-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("kanban-columns", JSON.stringify(columns));
  }, [columns]);

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addColumn() {
    const name = prompt("Add name of column");
    if (!name || !name.trim()) return;
    setColumns([...columns, name.trim()]);
  }

  function deleteColumn(indexToDelete) {
    const updatedColumns = columns.filter((_, i) => i !== indexToDelete);
    const updatedTasks = tasks
      .filter((task) => task.columnIndex !== indexToDelete)
      .map((task) =>
        task.columnIndex > indexToDelete
          ? { ...task, columnIndex: task.columnIndex - 1 }
          : task
      );
    setColumns(updatedColumns);
    setTasks(updatedTasks);
  }

  function addTask(columnIndex, taskData) {
    const newTask = { id: Date.now(), columnIndex, ...taskData };
    setTasks([...tasks, newTask]);
  }

  function deleteTask(taskId) {
  setTasks(tasks.filter((task) => task.id !== taskId));
}

  return (
    <>
      <Navbar addColumn={addColumn} />
      <Board
        columns={columns}
        tasks={tasks}
        deleteColumn={deleteColumn}
        addTask={addTask}
        deleteTask={deleteTask}
      />
    </>

    
  );
}

export default App;