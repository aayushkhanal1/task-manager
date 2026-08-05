import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask(task);

    setTask("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-xl mt-10"
    >
      <h2 className="text-2xl font-bold mb-4">
        Add New Task
      </h2>

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none"
      />

      <button
        type="submit"
        className="mt-4 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg"
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;