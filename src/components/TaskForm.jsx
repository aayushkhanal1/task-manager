import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask({
      title: task,
      priority: priority,
      dueDate: dueDate,
    });

    setTask("");
    setPriority("Medium");
    setDueDate("");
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

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full p-3 mt-4 rounded-lg bg-slate-700 text-white outline-none"
      >
        <option value="High">🔴 High</option>
        <option value="Medium">🟡 Medium</option>
        <option value="Low">🟢 Low</option>
      </select>
<input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
  className="w-full p-3 mt-4 rounded-lg bg-slate-700 text-white outline-none"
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