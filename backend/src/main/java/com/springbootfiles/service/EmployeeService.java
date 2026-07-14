package com.springbootfiles.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.springbootfiles.entity.Employee;
import com.springbootfiles.repository.EmployeeRepository;

@Service
public class EmployeeService {
	
	@Autowired
	private EmployeeRepository repository;
	
	
	//
	public Employee saveEmployee(Employee emp) {
		return repository.save(emp);
	}
	
	//retrieve
	public List<Employee> getAllEmployees() {
		return repository.findAll();
	}
	
	
	//update
	public Employee updateEmployee(Long id, Employee emp) {
		
		Employee Existingemp = repository.findById(id).orElse(null);
		
		if(Existingemp != null) {
			
			Existingemp.setEname(emp.getEname());
			Existingemp.setEsal(emp.getEsal());
			Existingemp.setEdpart(emp.getEdpart());
			
			return repository.save(Existingemp);
		}
		
		return null;
		
	}
	
	//delete
	public void deleteEmployee(Long id) {
		
		repository.deleteById(id);
		
	}

}
