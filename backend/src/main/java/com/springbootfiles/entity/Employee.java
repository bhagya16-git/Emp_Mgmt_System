package com.springbootfiles.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="employee")
public class Employee {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long eid;
	
	private String ename;
	
	private int esal;
	
	private String edpart;

	public Employee() {
		super();
	}

	public Employee(Long eid, String ename, int esal, String edpart) {
		super();
		this.eid = eid;
		this.ename = ename;
		this.esal = esal;
		this.edpart = edpart;
	}

	public Long getEid() {
		return eid;
	}

	public void setEid(Long eid) {
		this.eid = eid;
	}

	public String getEname() {
		return ename;
	}

	public void setEname(String ename) {
		this.ename = ename;
	}

	public int getEsal() {
		return esal;
	}

	public void setEsal(int esal) {
		this.esal = esal;
	}

	public String getEdpart() {
		return edpart;
	}

	public void setEdpart(String edpart) {
		this.edpart = edpart;
	}
	
	
	

}
