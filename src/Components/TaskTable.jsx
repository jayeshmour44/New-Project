const TaskTable = ({ tasks, onToggle, onDelete, onEdit }) => {
  return (
    <div className="right-table">
      <h2>Tasks</h2>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 && (
            <tr>
              <td colSpan="4" className="no-data">
                No tasks available
              </td>
            </tr>
          )}

          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>

              <td>
                <span
                  className={task.completed ? "badge green" : "badge red"}
                >
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </td>

              <td>
                <button className="btn small" onClick={() => onToggle(task.id)}>
                  ✔
                </button>
                <button className="btn small" onClick={() => onEdit(task)}>✏️</button>
                <button className="btn small red-btn" onClick={() => onDelete(task.id)}>
                  ✖
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
