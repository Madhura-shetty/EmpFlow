import React from "react";

// Reusable statistics card used across the Dashboard
function StatCard({ icon, label, value, accent }) {
  return (
    <div className={`stat-card stat-card-${accent}`}>
      <span className="stat-card-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="stat-card-value">{value}</p>
        <p className="stat-card-label">{label}</p>
      </div>
    </div>
  );
}

export default StatCard;
