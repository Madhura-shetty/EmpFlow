import React, { useState } from "react";

const DEPARTMENTS = [
  "Engineering",
  "Human Resources",
  "Sales",
  "Marketing",
  "Finance",
  "Design",
];

const initialFormState = {
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  status: "Active",
  salary: "",
  joiningDate: "",
  address: "",
  image: "",
};

// Shared form used by both the Add and Edit Employee pages
function EmployeeForm({ initialData, onSubmit, submitLabel = "Save Employee" }) {
  const [formData, setFormData] = useState({ ...initialFormState, ...initialData });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.employeeId.trim()) newErrors.employeeId = "Employee ID is required.";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Phone number must be exactly 10 digits.";
    }

    if (!formData.department) newErrors.department = "Department is required.";
    if (!formData.designation.trim()) newErrors.designation = "Designation is required.";

    if (!formData.salary) {
      newErrors.salary = "Salary is required.";
    } else if (Number(formData.salary) <= 0) {
      newErrors.salary = "Salary must be a positive number.";
    }

    if (!formData.joiningDate) newErrors.joiningDate = "Joining date is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      const payload = {
        ...formData,
        salary: Number(formData.salary),
        image:
        formData.image ||
        "https://api.dicebear.com/9.x/bottts/svg?seed=Employee",
      };
      await onSubmit(payload);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="employeeId">Employee ID *</label>
          <input
            id="employeeId"
            name="employeeId"
            type="text"
            value={formData.employeeId}
            onChange={handleChange}
            className={errors.employeeId ? "input-error" : ""}
          />
          {errors.employeeId && <span className="field-error">{errors.employeeId}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="10-digit number"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? "input-error" : ""}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? "input-error" : ""}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <span className="field-error">{errors.department}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="designation">Designation *</label>
          <input
            id="designation"
            name="designation"
            type="text"
            value={formData.designation}
            onChange={handleChange}
            className={errors.designation ? "input-error" : ""}
          />
          {errors.designation && <span className="field-error">{errors.designation}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary (per annum) *</label>
          <input
            id="salary"
            name="salary"
            type="number"
            min="0"
            value={formData.salary}
            onChange={handleChange}
            className={errors.salary ? "input-error" : ""}
          />
          {errors.salary && <span className="field-error">{errors.salary}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="joiningDate">Joining Date *</label>
          <input
            id="joiningDate"
            name="joiningDate"
            type="date"
            value={formData.joiningDate}
            onChange={handleChange}
            className={errors.joiningDate ? "input-error" : ""}
          />
          {errors.joiningDate && <span className="field-error">{errors.joiningDate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="address">Address</label>
          <input
            id="address"
            name="address"
            type="text"
            value={formData.address}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-large" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default EmployeeForm;
