// Central place for all REST API calls to the JSON Server backend
const BASE_URL = "http://localhost:8000/employees";

/**
 * Fetch all employees
 */
export async function getEmployees() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch employees. Is the JSON Server running?");
  }
  return response.json();
}

/**
 * Fetch a single employee by id
 */
export async function getEmployeeById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Employee not found.");
  }
  return response.json();
}

/**
 * Create a new employee
 */
export async function createEmployee(employeeData) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employeeData),
  });
  if (!response.ok) {
    throw new Error("Failed to create employee.");
  }
  return response.json();
}

/**
 * Update an existing employee
 */
export async function updateEmployee(id, employeeData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employeeData),
  });
  if (!response.ok) {
    throw new Error("Failed to update employee.");
  }
  return response.json();
}

/**
 * Delete an employee
 */
export async function deleteEmployee(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete employee.");
  }
  return true;
}
