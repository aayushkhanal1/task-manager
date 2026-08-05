import { FaTrash, FaCheckCircle } from "react-icons/fa";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Tasks</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks added yet.</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-slate-800 p-4 rounded-lg flex justify-between items-center"
            >
              <span
                className={`text-lg ${
                  task.completed
                    ? "line-through text-green-400"
                    : "text-white"
                }`}
              >
                {task.title}
              </span>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleComplete(task.id)}
                  className="text-green-400 hover:text-green-300 transition"
                  title="Mark as Complete"
                >
                  <FaCheckCircle size={20} />
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-400 transition"
                  title="Delete Task"
                >
                  <FaTrash size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;