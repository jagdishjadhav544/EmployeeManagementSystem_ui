import { useState, useEffect } from 'react';
import { updateEmployee } from '../services/employeeService';

function EditEmployee({ employee, onCancel, onUpdated }) {

  const [formData, setFormData] = useState(employee);

  useEffect(() => {
    setFormData(employee);
  }, [employee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateEmployee(employee.employeeId, {
        ...formData,
        salary: Number(formData.salary)
      });

      alert('Employee updated successfully!');
      onUpdated();

    } catch (error) {
      console.log(error.response?.data);
      alert('Update failed!');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Edit Employee</h3>

      <form onSubmit={handleSubmit}>
        {Object.keys(formData)
          .filter(key => ![
            'employeeId',
            'isActive',
            'createdDate',
            'updatedDate'
          ].includes(key))
          .map(key => (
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
                value={formData[key] ?? ''}
                onChange={handleChange}
                className="form-control"
                required={key !== 'address'}
              />
            </div>
          ))}

        <button type="submit" className="btn btn-primary me-2">
          Update Employee
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;