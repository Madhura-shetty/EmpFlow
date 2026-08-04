import React from "react";

// Reusable empty-state block for when no results are found
function EmptyState({ icon = "📭", title, message }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;
