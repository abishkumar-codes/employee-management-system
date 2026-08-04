package com.example.employeemanagementsystem.service;



import java.util.List;

import org.springframework.data.domain.Page;

import com.example.employeemanagementsystem.dto.EmployeeRequestDto;
import com.example.employeemanagementsystem.dto.EmployeeResponseDto;
//import com.example.employeemanagementsystem.entity.Employee;

public interface EmployeeService {
	
	
	EmployeeResponseDto saveEmployee(EmployeeRequestDto employeeRequestDto);
	
	Page<EmployeeResponseDto> getAllEmployees(int page, int size, String sortBy, String direction);
	
	EmployeeResponseDto getEmployeeById(Long id);
	
	EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto employeeRequestDto);
	
	void deleteEmployee(Long id);
	
	// search by name
	List<EmployeeResponseDto> searchEmployeesByName(String name);
	
	// search by email
	EmployeeResponseDto searchEmployeeByEmail(String email);
	
	// search by department
	List<EmployeeResponseDto> searchEmployeesByDepartment(Long departmentId);

}
