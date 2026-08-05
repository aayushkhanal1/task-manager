function SearchBar({ search, setSearch }) {
  return (
    <div className="mt-8 mb-6">
      <input
        type="text"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-cyan-400"
      />
    </div>
  );
}

export default SearchBar;