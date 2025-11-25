import { useState, useCallback } from "react";

const TaskInput = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = useCallback(() => {
    if (!title || !desc) return alert("Please enter both title and description");

    onAdd({
      id: Date.now(),
      title,
      description: desc,
      completed: false,
    });

    setTitle("");
    setDesc("");
  }, [title, desc, onAdd]);

  return (
    <div className="left-card">
      <h2>Add Task</h2>

      <label>Title</label>
      <input
        type="text"
        placeholder="Enter task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Description</label>
      <textarea
        placeholder="Enter task description..."
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>

      <button className="btn" onClick={submit}>
        Add Task
      </button>
    </div>
  );
};

export default TaskInput;
