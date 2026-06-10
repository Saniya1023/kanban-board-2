import { useState } from "react";
import AddTaskForm from "./AddTaskForm";

function Board({ columns, tasks, deleteColumn, addTask, deleteTask }) {
  const [activeColumn, setActiveColumn] = useState(null);

  return (
    <div className="board">
      {columns.map((column, index) => {
        const columnTasks = tasks.filter((t) => t.columnIndex === index);

        return (
          <div key={index} className="column">
            {/* Column header */}
            <div className="column-header">
              <div className="column-title">
                <h2>{column}</h2>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteColumn(index)}
              >
                🗑 Delete
              </button>
            </div>

            {/* Task cards */}
            {columnTasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-top">
                  <h4 className="task-title">{task.title}</h4>

                <div className="task-top-right">
  <span className={`priority-badge ${task.priority}`}>
    {task.priority}
  </span>
  <button
    className="task-delete-btn"
    onClick={() => deleteTask(task.id)}
  >
    ✕
  </button>
</div>  
                  
                </div>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}
                {task.date && (
                  <p className="task-date">📅 {task.date}</p>
                )}
              </div>
            ))}

            {/* Add task button */}
            <button
              className="add-task-btn"
              onClick={() => setActiveColumn(index)}
            >
              + Add task
            </button>

            {/* Modal form */}
            {activeColumn === index && (
              <AddTaskForm
                columnIndex={index}
                addTask={addTask}
                closeForm={() => setActiveColumn(null)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Board;