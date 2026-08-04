import { useMemo, useState } from "react";
import { useEmployeeContext } from "../context/EmployeeContext";

const PAGE_SIZE = 10;

/**
 * Custom hook that layers search, multi-filtering, and pagination
 * on top of the global employee list from EmployeeContext.
 */
function useEmployees() {
  const { employees, isLoading, error } = useEmployeeContext();

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    department: "all",
    status: "all",
    designation: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Unique dropdown options derived from the current employee data
  const departments = useMemo(
    () => ["all", ...new Set(employees.map((emp) => emp.department))],
    [employees]
  );
  const designations = useMemo(
    () => ["all", ...new Set(employees.map((emp) => emp.designation))],
    [employees]
  );
  const statuses = ["all", "Active", "Inactive"];

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const updateSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        emp.name.toLowerCase().includes(term) || emp.employeeId.toLowerCase().includes(term);

      const matchesDepartment =
        filters.department === "all" || emp.department === filters.department;
      const matchesStatus = filters.status === "all" || emp.status === filters.status;
      const matchesDesignation =
        filters.designation === "all" || emp.designation === filters.designation;

      return matchesSearch && matchesDepartment && matchesStatus && matchesDesignation;
    });
  }, [employees, searchTerm, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE));

  const paginatedEmployees = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredEmployees.slice(start, start + PAGE_SIZE);
  }, [filteredEmployees, currentPage]);

  return {
    isLoading,
    error,
    searchTerm,
    updateSearch,
    filters,
    updateFilter,
    departments,
    designations,
    statuses,
    filteredEmployees,
    paginatedEmployees,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults: filteredEmployees.length,
  };
}

export default useEmployees;
