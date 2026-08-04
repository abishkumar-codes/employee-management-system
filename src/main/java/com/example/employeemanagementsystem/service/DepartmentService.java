package com.example.employeemanagementsystem.service;

import java.util.List;

import com.example.employeemanagementsystem.dto.DepartmentRequestDto;
import com.example.employeemanagementsystem.dto.DepartmentResponseDto;

public interface DepartmentService {
	
	DepartmentResponseDto saveDepartment(DepartmentRequestDto departmentRequestDto);
	
	List<DepartmentResponseDto> getAllDepartments();
	
	DepartmentResponseDto getDepartmentById(Long id);
	
	DepartmentResponseDto updateDepartment(Long id, DepartmentRequestDto departmentRequestDto);
	
	void deleteDepartment(Long id);

}
