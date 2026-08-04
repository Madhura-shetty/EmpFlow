import React from "react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {year} EmpFlow. All rights reserved.</p>
        <p className="footer-subtext">Employee Management System built with React</p>
      </div>
    </footer>
  );
}

export default Footer;
