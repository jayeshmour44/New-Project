import { Routes, Route, Link } from "react-router-dom";
import TaskManager from "./Pages/TaskManager";
import Posts from "./Pages/Posts";
import PostDetails from "./Pages/PostDetails";

const App = () => {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <Link to="/">Task Manager</Link>
        <Link to="/posts">Posts</Link>
      </nav>

      {/* Routing */}
      <Routes>
        <Route path="/" element={<TaskManager />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />
      </Routes>
    </div>
  );
};

export default App;
