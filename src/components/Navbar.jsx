import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          Emp<span>Flow</span>
        </NavLink>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={isOpen ? "navbar-links open" : "navbar-links"}>
          <NavLink to="/" end className="navbar-link" onClick={closeMenu}>
            Dashboard
          </NavLink>
          <NavLink to="/employees" className="navbar-link" onClick={closeMenu}>
            Employees
          </NavLink>
          <NavLink to="/add-employee" className="navbar-link navbar-cta" onClick={closeMenu}>
            + Add Employee
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
