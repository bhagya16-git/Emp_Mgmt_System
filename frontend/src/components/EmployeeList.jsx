import React from 'react'

function EmployeeList({employees, editEmployee, removeEmployee}) {
  return (
    <>
      <h2>Employee List: </h2>
        <div className="table-container">
        <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees && employees.map((emp) => (
                    <tr key={emp.eid}>
                        <td>{emp.eid}</td>
                        <td>{emp.ename}</td>
                        <td>{emp.edpart}</td>
                        <td>{emp.esal}</td>
                        <td>
                            <button className="edit-btn" onClick={() => editEmployee(emp)}> Edit </button>
                            <button className="delete-btn" onClick={() => removeEmployee(emp.eid)}> Delete </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    </>
  )
}

export default EmployeeList;