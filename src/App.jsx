


import FilterButtons from "./components/FilterButtons";
import SearchBar from "./components/SearchBar";
import { useState } from "react";
import Navbar from "./components/Navbar";
import DashboardCard from "./components/DashboardCard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";



function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");


  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      title: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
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
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard
            title="Total Tasks"
            count={tasks.length}
          />

          <DashboardCard
            title="Completed"
            count={tasks.filter(task => task.completed).length}
          />

          <DashboardCard
            title="Pending"
            count={tasks.filter(task => !task.completed).length}
          />
        </div>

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
        />
      </div>
    </div>
  );
}

export default App;