package com.springbootfiles.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springbootfiles.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long>{
	
	

}
