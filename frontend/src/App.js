import './App.css';
import React, { useState, useEffect } from 'react';

import { getEmployees, 
         addEmployee, 
         updateEmployee, 
         deleteEmployee
        } 
        from './services/EmployeeServices';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';

function App() {

  const[employees, setEmployees] = useState([]);
  const[editEmp, setEditEmp] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {

    
  getEmployees()
    .then((response) => {
        setEmployees(response);
    })
    .catch((error) => {
        console.error("Error fetching employees:", error);
    });
  }

  

  const addEmp = (employee) => {
    addEmployee(employee)
      .then(() => fetchEmployees())
      .catch((error) => console.log(error));
  };

  const updateEmp = (employee) => {
    updateEmployee(employee.eid, employee)
      .then(() => {
        fetchEmployees();
        setEditEmp(null);
      })
      .catch((error) => console.log(error));
  };

    const removeEmployee = (id) => {
      deleteEmployee(id)
      .then(() => fetchEmployees())
      .catch((error) => console.log(error));
  };

   

    const editEmployee = (employee) => {
      setEditEmp(employee);         
  };

  
  return (
    <div className="App">

      <h1>Employee Management System</h1>

      <EmployeeForm 
        addEmp={addEmp} 
        editEmp={editEmp} 
        updateEmp={updateEmp} 
      />

      <EmployeeList 
        employees={employees} 
        editEmployee={editEmployee} 
        removeEmployee={removeEmployee} 
      />  

    </div>
  );
}

export default App;
