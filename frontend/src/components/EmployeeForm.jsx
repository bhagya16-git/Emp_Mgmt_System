import React from 'react'
import { useEffect } from 'react';

function EmployeeForm({addEmp, updateEmp, editEmp}) {

    const [emp, setEmp] = React.useState({
        ename: '',
        edpart: '',
        esal: ''
    });

    useEffect(() => {
        if (editEmp) {
            setEmp(editEmp);
        }
    }, [editEmp]);



    const handleChange = (e) => {
        setEmp({...emp, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(emp);
        if (emp.eid) {
            updateEmp(emp);
        } else {
            addEmp(emp);
        }

        setEmp({
            ename: '',
            edpart: '',
            esal: ''
        });
    };



  return (
    <div className="form-container">
     <h2>{emp.eid ? "Update Employee" : "Add Employee"}</h2>
        <form onSubmit={handleSubmit}>

            <input type="text" 
            name='ename'
            placeholder='Employee Name' 
            value={emp.ename} 
            onChange={handleChange}
            required
             />

            <input type="text" 
            name='edpart'
            placeholder='Employee Department' 
            value={emp.edpart} 
            onChange={handleChange}
            required
             />


            <input type="number" 
            name='esal'
            placeholder='Employee Salary' 
            value={emp.esal} 
            onChange={handleChange}
            required
             />

            <button type='submit'>
                {emp.eid ? 'Update Employee' : 'Add Employee'}
            </button>
        </form>
            
    </div>
  )
}

export default EmployeeForm;