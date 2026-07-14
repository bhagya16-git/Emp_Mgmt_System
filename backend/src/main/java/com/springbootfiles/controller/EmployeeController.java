package com.springbootfiles.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.springbootfiles.entity.Employee;
import com.springbootfiles.service.EmployeeService;


@CrossOrigin(origins="http://localhost:3001")
@RestController
public class EmployeeController {
	
	
	@Autowired
	private EmployeeService service;
	
	
	@PostMapping("/employees")
	public Employee saveEmployee(@RequestBody Employee employee) {
		
		return service.saveEmployee(employee);
	}
	
	@PutMapping("/employees/{id}")
	public Employee updateEmployee(@PathVariable long id, @RequestBody Employee employee ) {
		
		return service.updateEmployee(id, employee);
	}
	
	
	@DeleteMapping("/employees/{id}")
	public String deleteEmployee(@PathVariable long id) {
		
		service.deleteEmployee(id);
		
		return "";
		
	}
	
	@GetMapping("/employees")
	public List<Employee> getAllEmployees() {
		
		return service.getAllEmployees();
		
	}

}
