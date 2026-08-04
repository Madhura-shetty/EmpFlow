import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEmployeeContext } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import ConfirmModal from "../components/ConfirmModal";

function EmployeeDetails() {
  const { id } = useParams();
  const { getEmployee, removeEmployee } = useEmployeeContext();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] = useState(false);

  const employee = getEmployee(id);

  const handleDelete = async () => {
    try {
      await removeEmployee(id);
      showToast(`${employee.name} was removed.`);
      navigate("/employees");
    } catch (err) {
      showToast("Failed to delete employee.", "error");
    } finally {
      setShowConfirm(false);
    }
  };

  if (!employee) {
    return (
      <div className="error-message">
        <p>Employee not found.</p>
        <Link to="/employees" className="btn btn-primary">
          Back to Employees
        </Link>
      </div>
    );
  }

  return (
    <div className="employee-details-page">
      <Link to="/employees" className="back-link">
        ← Back to employees
      </Link>

      <div className="details-card">
        <div className="details-header">
          <img src={employee.image} alt={employee.name} className="details-avatar" />
          <div>
            <h1>{employee.name}</h1>
            <p className="details-subtitle">
              {employee.designation} · {employee.department}
            </p>
            <span
              className={
                employee.status === "Active" ? "status-badge active" : "status-badge inactive"
              }
            >
              {employee.status}
            </span>
          </div>
        </div>

        <div className="details-grid">
          <div className="details-item">
            <span className="details-label">Employee ID</span>
            <span className="details-value">{employee.employeeId}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Email</span>
            <span className="details-value">{employee.email}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Phone</span>
            <span className="details-value">{employee.phone}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Department</span>
            <span className="details-value">{employee.department}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Designation</span>
            <span className="details-value">{employee.designation}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Salary</span>
            <span className="details-value">${Number(employee.salary).toLocaleString()} / yr</span>
          </div>
          <div className="details-item">
            <span className="details-label">Joining Date</span>
            <span className="details-value">
              {new Date(employee.joiningDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="details-item">
            <span className="details-label">Address</span>
            <span className="details-value">{employee.address || "—"}</span>
          </div>
        </div>

        <div className="details-actions">
          <Link to={`/edit/${employee.id}`} className="btn btn-outline">
            Edit Employee
          </Link>
          <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>
            Delete Employee
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        title="Delete Employee"
        message={`Are you sure you want to remove ${employee.name}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}

export default EmployeeDetails;
