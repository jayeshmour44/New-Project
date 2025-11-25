import { useReducer, useEffect, useMemo, useCallback, useState, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { taskReducer, initialState } from "../Reducer/TaskReducer";
import TaskInput from "../Components/TaskInput";
import FilterButtons from "../Components/FilterButtons";
import TaskTable from "../Components/TaskTable";
import EditTaskModal from "../Components/EditTaskModal";

const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  const [tasks, dispatch] = useReducer(taskReducer, initialState, () => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task) => {
    dispatch({ type: "ADD_TASK", payload: task });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: "REMOVE_TASK", payload: id });
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  }, []);

  const updateTask = (id, updatedData) => {
    dispatch({ type: "UPDATE_TASK", payload: { id, updatedData } });
  };

  const filteredTasks = useMemo(() => {
    if (filter === "completed") return tasks.filter((t) => t.completed);
    if (filter === "incomplete") return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <div className="main-layout">

      {/* LEFT PANEL */}
      <div className="left-panel">
        <TaskInput onAdd={addTask} />
        <FilterButtons filter={filter} setFilter={setFilter} />

        <button className="btn theme-btn" onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <TaskTable
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={(task) => setEditingTask(task)}
        />

        {/* EDIT MODAL */}
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={updateTask}
        />
      )}
      </div>

    </div>
  );
};

export default App;
