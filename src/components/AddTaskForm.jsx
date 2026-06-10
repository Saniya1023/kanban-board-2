import { useState } from "react";

function AddTaskForm({ columnIndex, addTask, closeForm }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("medium");

  function handleAdd() {
    if (!title.trim()) return;
    addTask(columnIndex, { title, description, date, priority });
    closeForm();
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>✏️ Add a task</h2>

        <label>Title</label>
        <input
          type="text"
          placeholder="Title of task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description</label>
        <textarea
          placeholder="Add description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="form-row">
          <div>
            <label>Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low"> Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label>Due date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-buttons">
          <button className="cancel-btn" onClick={closeForm}>
            Cancel
          </button>
          <button className="add-btn" onClick={handleAdd}>
            Add task
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskForm;