import AddEmployee from './Pages/AddEMployee';
import EmployeeList from './Pages/EmployeeList';

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Employee Management System
          </span>
        </div>
      </nav>
<AddEmployee/>
      <EmployeeList />
    </div>
  );
}

export default App;