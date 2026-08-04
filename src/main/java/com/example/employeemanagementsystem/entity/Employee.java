package com.example.employeemanagementsystem.entity;


import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "employees")
public class Employee {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	private String name;
	
	private String email;
	
	@JsonBackReference
	@ManyToOne
	@JoinColumn(name = "department_id")
	private Department department;
	
	private double salary;
	
	public Employee() {
		
	}
	
	public Employee(Long id, String name, String email, Department department, double salary) {
		this.id = id;
		this.name = name;
		this.email = email;
		this.department = department;
		this.salary = salary;
	}
	
	public Long getId( ) {
		return id;
	}
	
	public void setId(Long id) {
		this.id = id;
	}
	
	public String getName() {
		return name;
		
	}
	
	public void setName(String name) {
		this.name = name;
	}
	
	public String getEmail() {
		return email;
	}
	
	public void setEmail(String email) {
		this.email = email;
	}
	
	public Department getDepartment() {
	    return department;
	}
	
	public void setDepartment(Department department) {
	    this.department = department;
	}
	
	public double getSalary() {
		return salary;
	}
	
	public void setSalary(double salary) {
		this.salary = salary;
	}
	
	 @Override
	    public String toString() {
	        return "Employee [id=" + id + ", name=" + name + ", email=" + email + ", department=" + department
	                + ", salary=" + salary + "]";
	    }

}
