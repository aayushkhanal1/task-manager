import { FaTasks, FaCheckCircle, FaClock } from "react-icons/fa";
import ThemeToggle from "./components/ThemeToggle";
import { ToastContainer, toast } from "react-toastify";
import ProgressBar from "./components/ProgressBar";
import { useState, useEffect } from "react";

import FilterButtons from "./components/FilterButtons";
import SearchBar from "./components/SearchBar";

import Navbar from "./components/Navbar";
import DashboardCard from "./components/DashboardCard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";



function App() {
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});


const [search, setSearch] = useState("");
const [filter, setFilter] = useState("all");

const [editingId, setEditingId] = useState(null);
const [editingText, setEditingText] = useState("");
const [darkMode, setDarkMode] = useState(true);

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const addTask = (taskData) => {
  const newTask = {
    id: Date.now(),
    title: taskData.title,
    priority: taskData.priority,
     dueDate: taskData.dueDate,
    completed: false,
  };

  setTasks([...tasks, newTask]);
  toast.success("Task Added Successfully");
};
   
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    toast.error("Task Deleted");
  };
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
    toast.success("Task Status Updated");
  };

const startEdit = (task) => {
  setEditingId(task.id);
  setEditingText(task.title);
};

const saveEdit = () => {
  setTasks(
    tasks.map((task) =>
      task.id === editingId
        ? { ...task, title: editingText }
        : task
        
    )
    
  );
 toast.info("Task Updated");
  setEditingId(null);
  setEditingText("");
};

const cancelEdit = () => {
  setEditingId(null);
  setEditingText("");
};

const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "all"
      ? true
      : filter === "completed"
      ? task.completed
      : !task.completed;

  return matchesSearch && matchesFilter;
});
  return (
<div
  className={`min-h-screen ${
    darkMode
      ? "bg-slate-950 text-white"
      : "bg-gray-100 text-black"
  } transition-all duration-300`}
>
      <Navbar />

<div className="max-w-6xl mx-auto px-8 pt-6 flex justify-end">
  <ThemeToggle
    darkMode={darkMode}
    setDarkMode={setDarkMode}
  />
</div>
      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard
            title="Total Tasks"
            count={tasks.length}
            icon={<FaTasks />}
    color="text-cyan-400"
          />

          <DashboardCard
            title="Completed"
            count={tasks.filter(task => task.completed).length}
            icon={<FaCheckCircle />}
    color="text-green-400"
          />

          <DashboardCard
            title="Pending"
            count={tasks.filter(task => !task.completed).length}
          />
        </div>

<ProgressBar
  completed={tasks.filter((task) => task.completed).length}
  total={tasks.length}
  icon={<FaClock />}
    color="text-yellow-400"
/>

        <TaskForm addTask={addTask} />
        <SearchBar
          search={search}
          setSearch={setSearch}
        />
        <FilterButtons
  filter={filter}
  setFilter={setFilter}
/>
        <TaskList
  tasks={filteredTasks}
  deleteTask={deleteTask}
  toggleComplete={toggleComplete}
  editingId={editingId}
  editingText={editingText}
  setEditingText={setEditingText}
  startEdit={startEdit}
  saveEdit={saveEdit}
  cancelEdit={cancelEdit}
/>
      </div>
      <ToastContainer
  position="top-right"
  autoClose={2000}
  theme="dark"
/>
    </div>
  );

}
export default App;