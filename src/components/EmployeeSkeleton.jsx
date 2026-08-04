import React from "react";

// Loading placeholder shown while employee data is being fetched
function EmployeeSkeleton() {
  return (
    <div className="employee-card skeleton-card">
      <div className="employee-card-header">
        <div className="skeleton skeleton-avatar" />
      </div>
      <div className="employee-card-body">
        <div className="skeleton skeleton-line" style={{ width: "70%" }} />
        <div className="skeleton skeleton-line" style={{ width: "40%" }} />
        <div className="skeleton skeleton-line" style={{ width: "90%" }} />
        <div className="skeleton skeleton-line" style={{ width: "80%" }} />
      </div>
    </div>
  );
}

export default EmployeeSkeleton;
