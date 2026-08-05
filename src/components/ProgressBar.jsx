function ProgressBar({ completed, total }) {
  const percentage =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-slate-800 p-6 rounded-xl mt-8 shadow-lg">
      <div className="flex justify-between mb-2">
        <h2 className="text-lg font-semibold">Task Progress</h2>
        <span>{percentage}%</span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
        <div
          className="bg-cyan-500 h-4 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p className="mt-3 text-gray-400">
        {completed} Completed / {total} Total
      </p>
    </div>
  );
}

export default ProgressBar;