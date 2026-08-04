import React from "react";
import { Link } from "react-router-dom";

function EmployeeCard({ employee, onDeleteClick }) {
  return (
    <div className="employee-card">
      <div className="employee-card-header">
        <img src={employee.image} alt={employee.name} className="employee-avatar" />
        <span
          className={
            employee.status === "Active" ? "status-badge active" : "status-badge inactive"
          }
        >
          {employee.status}
        </span>
      </div>

      <div className="employee-card-body">
        <h3 className="employee-name">{employee.name}</h3>
        <p className="employee-id">{employee.employeeId}</p>

        <div className="employee-meta">
          <p>
            <strong>Department:</strong> {employee.department}
          </p>
          <p>
            <strong>Designation:</strong> {employee.designation}
          </p>
          <p className="employee-email">
            <strong>Email:</strong> {employee.email}
          </p>
        </div>
      </div>

      <div className="employee-card-actions">
        <Link to={`/employees/${employee.id}`} className="btn btn-secondary">
          View
        </Link>
        <Link to={`/edit/${employee.id}`} className="btn btn-outline">
          Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDeleteClick(employee)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default EmployeeCard;
