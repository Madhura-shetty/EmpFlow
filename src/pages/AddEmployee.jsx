import React from "react";
import { useNavigate } from "react-router-dom";
import { useEmployeeContext } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import EmployeeForm from "../components/EmployeeForm";

function AddEmployee() {
  const { addEmployee } = useEmployeeContext();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await addEmployee(formData);
      showToast("Employee added successfully!");
      navigate("/employees");
    } catch (err) {
      showToast("Failed to add employee.", "error");
    }
  };

  return (
    <div className="form-page">
      <div className="page-header">
        <h1>Add New Employee</h1>
        <p>Fill in the details below to add a new employee record.</p>
      </div>

      <div className="form-card">
        <EmployeeForm onSubmit={handleSubmit} submitLabel="Add Employee" />
      </div>
    </div>
  );
}

export default AddEmployee;
