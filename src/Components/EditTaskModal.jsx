import { useState, useEffect } from "react";

const EditTaskModal = ({ task, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDesc(task.description);
    }
  }, [task]);

  const saveHandler = () => {
    onSave(task.id, { title, description: desc });
    onClose();
  };

  if (!task) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Edit Task</h2>

        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Description</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} />

        <div className="modal-actions">
          <button className="btn" onClick={saveHandler}>
            Save
          </button>
          <button className="btn red-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;
