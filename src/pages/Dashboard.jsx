import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useEmployeeContext } from "../context/EmployeeContext";
import StatCard from "../components/StatCard";
import Spinner from "../components/Spinner";

function Dashboard() {
  const { employees, isLoading, error } = useEmployeeContext();

  const stats = useMemo(() => {
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter((emp) => emp.status === "Active").length;
    const inactiveEmployees = totalEmployees - activeEmployees;
    const departments = new Set(employees.map((emp) => emp.department));

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      departmentCount: departments.size,
    };
  }, [employees]);

  const recentEmployees = useMemo(() => {
    return [...employees]
      .sort((a, b) => new Date(b.joiningDate) - new Date(a.joiningDate))
      .slice(0, 5);
  }, [employees]);

  if (isLoading) return <Spinner />;

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <section className="page-header">
        <h1>HR Dashboard</h1>
        <p>Welcome back — here's a snapshot of your organization.</p>
      </section>

      <div className="stats-grid">
        <StatCard icon="👥" label="Total Employees" value={stats.totalEmployees} accent="blue" />
        <StatCard icon="✅" label="Active Employees" value={stats.activeEmployees} accent="green" />
        <StatCard icon="🚫" label="Inactive Employees" value={stats.inactiveEmployees} accent="red" />
        <StatCard icon="🏢" label="Departments" value={stats.departmentCount} accent="purple" />
      </div>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Recently Joined</h2>
          <Link to="/employees" className="section-link">
            View all employees →
          </Link>
        </div>

        {recentEmployees.length === 0 ? (
          <p className="text-muted">No employees yet.</p>
        ) : (
          <div className="recent-list">
            {recentEmployees.map((emp) => (
              <Link to={`/employees/${emp.id}`} key={emp.id} className="recent-item">
                <img src={emp.image} alt={emp.name} className="recent-avatar" />
                <div>
                  <p className="recent-name">{emp.name}</p>
                  <p className="recent-role">
                    {emp.designation} · {emp.department}
                  </p>
                </div>
                <span
                  className={
                    emp.status === "Active" ? "status-badge active" : "status-badge inactive"
                  }
                >
                  {emp.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
