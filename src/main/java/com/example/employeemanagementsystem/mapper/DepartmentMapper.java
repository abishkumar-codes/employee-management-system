package com.example.employeemanagementsystem.mapper;

import java.util.ArrayList;
import java.util.List;

import com.example.employeemanagementsystem.dto.DepartmentRequestDto;
import com.example.employeemanagementsystem.dto.DepartmentResponseDto;
import com.example.employeemanagementsystem.dto.EmployeeSummaryDto;
import com.example.employeemanagementsystem.entity.Department;
import com.example.employeemanagementsystem.entity.Employee;

public class DepartmentMapper {
	
	// Request DTO  - Entity
	public static Department mapToDepartment(DepartmentRequestDto departmentRequestDto) {
		
		Department department = new Department();
		
		department.setDepartmentName(departmentRequestDto.getDepartmentName());
		department.setDepartmentCode(departmentRequestDto.getDepartmentCode());
		department.setDepartmentLocation(departmentRequestDto.getDepartmentLocation());
		
		return department;
	}
	
	// Entity - Response DTO
	public static DepartmentResponseDto mapToDepartmentResponseDto(Department department) {
		
		DepartmentResponseDto departmentResponseDto = new DepartmentResponseDto();
		
		departmentResponseDto.setId(department.getId());
		departmentResponseDto.setDepartmentName(department.getDepartmentName());
		departmentResponseDto.setDepartmentCode(department.getDepartmentCode());
		departmentResponseDto.setDepartmentLocation(department.getDepartmentLocation());
		
		//Employee List Mapping
		List<EmployeeSummaryDto> employeeSummaryDtos = new ArrayList<>();
		
		for(Employee employee : department.getEmployees()) {
			
			EmployeeSummaryDto employeeSummaryDto = new EmployeeSummaryDto();
			
			employeeSummaryDto.setId(employee.getId());
			employeeSummaryDto.setName(employee.getName());
			employeeSummaryDto.setEmail(employee.getEmail());
			
			employeeSummaryDtos.add(employeeSummaryDto);
		}
		
		departmentResponseDto.setEmployees(employeeSummaryDtos);
		
		return departmentResponseDto;
		
	}
			

}
