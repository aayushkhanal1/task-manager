import React from "react";

function DashboardCard({ title, count, icon, color }) {
  return (
    <div className="bg-slate-800 rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>

          <h2 className="text-4xl font-bold mt-2">
            {count}
          </h2>
        </div>

        <div className={`text-5xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;