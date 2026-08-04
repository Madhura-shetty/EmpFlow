import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import { useEmployeeContext } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeSkeleton from "../components/EmployeeSkeleton";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import EmptyState from "../components/EmptyState";
import ConfirmModal from "../components/ConfirmModal";

function Employees() {
  const {
    isLoading,
    error,
    searchTerm,
    updateSearch,
    filters,
    updateFilter,
    departments,
    designations,
    statuses,
    paginatedEmployees,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults,
  } = useEmployees();

  const { removeEmployee } = useEmployeeContext();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const handleDeleteConfirm = async () => {
    try {
      await removeEmployee(employeeToDelete.id);
      showToast(`${employeeToDelete.name} was removed.`);
    } catch (err) {
      showToast("Failed to delete employee.", "error");
    } finally {
      setEmployeeToDelete(null);
    }
  };

  return (
    <div className="employees-page">
      <div className="page-header page-header-row">
        <div>
          <h1>Employees</h1>
          <p>{totalResults} employee{totalResults !== 1 ? "s" : ""} found</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/add-employee")}>
          + Add Employee
        </button>
      </div>

      <div className="employees-controls">
        <SearchBar searchTerm={searchTerm} onSearchChange={updateSearch} />
        <FilterBar
          filters={filters}
          onFilterChange={updateFilter}
          departments={departments}
          designations={designations}
          statuses={statuses}
        />
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {isLoading && (
        <div className="employee-grid">
          {[...Array(6)].map((_, index) => (
            <EmployeeSkeleton key={index} />
          ))}
        </div>
      )}

      {!isLoading && !error && paginatedEmployees.length === 0 && (
        <EmptyState
          icon="🔍"
          title="No employees found"
          message="Try adjusting your search or filters."
        />
      )}

      {!isLoading && !error && paginatedEmployees.length > 0 && (
        <>
          <div className="employee-grid">
            {paginatedEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                onDeleteClick={setEmployeeToDelete}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <ConfirmModal
        isOpen={!!employeeToDelete}
        title="Delete Employee"
        message={
          employeeToDelete
            ? `Are you sure you want to remove ${employeeToDelete.name}? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => setEmployeeToDelete(null)}
      />
    </div>
  );
}

export default Employees;
