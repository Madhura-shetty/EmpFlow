import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/api";

const EmployeeContext = createContext();

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEmployees = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || "Something went wrong while loading employees.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  // Add a new employee, both on the server and in local state
  const addEmployee = async (employeeData) => {
    const newEmployee = await createEmployee(employeeData);
    setEmployees((prev) => [...prev, newEmployee]);
    return newEmployee;
  };

  // Update an existing employee
  const editEmployee = async (id, employeeData) => {
    const updated = await updateEmployee(id, employeeData);
    setEmployees((prev) => prev.map((emp) => (emp.id === id ? updated : emp)));
    return updated;
  };

  // Remove an employee
  const removeEmployee = async (id) => {
    await deleteEmployee(id);
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  const getEmployee = (id) => employees.find((emp) => String(emp.id) === String(id));

  const value = {
    employees,
    isLoading,
    error,
    loadEmployees,
    addEmployee,
    editEmployee,
    removeEmployee,
    getEmployee,
  };

  return <EmployeeContext.Provider value={value}>{children}</EmployeeContext.Provider>;
}

export function useEmployeeContext() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployeeContext must be used within an EmployeeProvider");
  }
  return context;
}
