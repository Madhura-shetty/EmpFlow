import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEmployeeContext } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import EmployeeForm from "../components/EmployeeForm";

function EditEmployee() {
  const { id } = useParams();
  const { getEmployee, editEmployee } = useEmployeeContext();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const employee = getEmployee(id);

  const handleSubmit = async (formData) => {
    try {
      await editEmployee(id, { ...employee, ...formData });
      showToast("Employee updated successfully!");
      navigate(`/employees/${id}`);
    } catch (err) {
      showToast("Failed to update employee.", "error");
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
    <div className="form-page">
      <div className="page-header">
        <h1>Edit Employee</h1>
        <p>Update the record for {employee.name}.</p>
      </div>

      <div className="form-card">
        <EmployeeForm
          initialData={employee}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}

export default EditEmployee;
