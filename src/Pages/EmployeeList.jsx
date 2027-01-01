import { useState, useEffect } from 'react';
import { getEmployees, deleteEmployee } from '../services/employeeService';


function EmployeeList() {

   
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
      alert('Unable to load employees!');
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this employee?");

    if (!confirmDelete) return;

    try {
        const response = await deleteEmployee(id);

        console.log("Delete response:", response);

        await fetchEmployees();

        alert("Employee deleted successfully!");
    }
    catch (error) {
        console.log("Delete error:", error.response?.data);
        console.log("Status:", error.response?.status);

        alert("Delete failed!");
    }
};

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Employee List</h3>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.employeeid}>
              <td>{emp.employeeid}</td>
              <td>{emp.employeeCode}</td>
              <td>{emp.firstName} {emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>
    <button
        className="btn btn-warning btn-sm me-2"
        onClick={() => alert("Edit Employee ID: " + emp.employeeId)}
    >
        Edit
    </button>

    <button
        className="btn btn-danger btn-sm"
        onClick={() => handleDelete(emp.employeeId)}
    >
        Delete
    </button>
</td>

            </tr>
          ))}
        </tbody>
      </table>

      {employees.length === 0 && (
        <p>No employees found.</p>
      )}
    </div>
  );
}

export default EmployeeList;