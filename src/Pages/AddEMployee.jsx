import { useState } from 'react';
import { addEmployee } from '../services/employeeService';

function AddEmployee() {

  const [employee, setEmployee] = useState({
    employeeCode: '',
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    gender: '',
    dateOfBirth: '',
    department: '',
    designation: '',
    salary: '',
    joiningDate: '',
    address: ''
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addEmployee({
        ...employee,
        salary: Number(employee.salary)
      });

      alert('Employee Added Successfully!');

    } catch (error) {
      console.log(error);
      alert('Error while adding employee!');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Add Employee</h3>

      <form onSubmit={handleSubmit}>

        {Object.keys(employee).map((key) => (
          <div className="mb-3" key={key}>
            <label>{key}</label>

            <input
              type={
                key === 'dateOfBirth' || key === 'joiningDate'
                  ? 'date'
                  : key === 'salary'
                  ? 'number'
                  : 'text'
              }
              name={key}
              value={employee[key]}
              onChange={handleChange}
              className="form-control"
              required={key !== 'address'}
            />
          </div>
        ))}

        <button type="submit" className="btn btn-primary">
          Save Employee
        </button>

      </form>
    </div>
  );
}

export default AddEmployee;