function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  editingId,
  editingText,
  setEditingText,
  startEdit,
  saveEdit,
  cancelEdit,
}) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-6">
        No tasks found.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-slate-800 rounded-xl p-5 shadow-lg"
        >
          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <span
                className={`px-2 py-1 rounded text-xs font-bold ${
                  task.priority === "High"
                    ? "bg-red-500"
                    : task.priority === "Medium"
                    ? "bg-yellow-500 text-black"
                    : "bg-green-500"
                }`}
              >
                {task.priority}
              </span>

              {editingId === task.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) =>
                    setEditingText(e.target.value)
                  }
                  className="bg-slate-700 px-3 py-2 rounded text-white"
                />
              ) : (
                <h3
                  className={`text-lg font-semibold ${
                    task.completed
                      ? "line-through text-gray-400"
                      : ""
                  }`}
                >
                  {task.title}
                </h3>
              )}
            </div>

            <div className="flex gap-2">

              {editingId === task.id ? (
                <>
                  <button
                    onClick={saveEdit}
                    className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded"
                  >
                    Save
                  </button>

                  <button
                    onClick={cancelEdit}
                    className="bg-gray-600 hover:bg-gray-700 px-3 py-2 rounded"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded"
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    onClick={() => startEdit(task)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-3 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                  >
                    Delete
                  </button>
                </>
              )}

            </div>
          </div>

          {/* Due Date */}

          {task.dueDate && (
            <p className="mt-3 text-sm text-gray-400">
                📅 Due:{" "}
                {new Date(task.dueDate).toLocaleDateString()}
            </p>
          )}

        </div>
      ))}
    </div>
  );
}

export default TaskList;