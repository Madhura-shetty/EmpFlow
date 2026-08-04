import React from "react";

// Allows filtering employees by department, status, and designation simultaneously
function FilterBar({ filters, onFilterChange, departments, designations, statuses }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="department-filter">Department</label>
        <select
          id="department-filter"
          value={filters.department}
          onChange={(e) => onFilterChange("department", e.target.value)}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept === "all" ? "All Departments" : dept}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === "all" ? "All Statuses" : status}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="designation-filter">Designation</label>
        <select
          id="designation-filter"
          value={filters.designation}
          onChange={(e) => onFilterChange("designation", e.target.value)}
        >
          {designations.map((designation) => (
            <option key={designation} value={designation}>
              {designation === "all" ? "All Designations" : designation}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
