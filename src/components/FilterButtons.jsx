function FilterButtons({ filter, setFilter }) {
  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded-lg ${
          filter === "all"
            ? "bg-cyan-500 text-white"
            : "bg-slate-700 text-gray-300"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={`px-4 py-2 rounded-lg ${
          filter === "pending"
            ? "bg-yellow-500 text-white"
            : "bg-slate-700 text-gray-300"
        }`}
      >
        Pending
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded-lg ${
          filter === "completed"
            ? "bg-green-500 text-white"
            : "bg-slate-700 text-gray-300"
        }`}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterButtons;