package com.example.employeemanagementsystem.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.example.employeemanagementsystem.dto.DepartmentRequestDto;
import com.example.employeemanagementsystem.dto.DepartmentResponseDto;
import com.example.employeemanagementsystem.service.DepartmentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
	
	private DepartmentService departmentService;
	
	public DepartmentController(DepartmentService departmentService) {
		this.departmentService = departmentService;
	}
	
	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public DepartmentResponseDto saveDepartment(
			@Valid @RequestBody DepartmentRequestDto departmentRequestDto) {
		
		return departmentService.saveDepartment(departmentRequestDto);
			
		}
	
	@GetMapping
	public List<DepartmentResponseDto> getAllDepartments(){
		
		return departmentService.getAllDepartments();
	}
	
	@GetMapping("/{id}")
	public DepartmentResponseDto getDepartmentById(@PathVariable Long id) {
		
		return departmentService.getDepartmentById(id);
	}
	
	@PutMapping("/{id}")
	public DepartmentResponseDto updateDepartment(@PathVariable Long id, @Valid @RequestBody DepartmentRequestDto departmentRequestDto) {
		
		return departmentService.updateDepartment(id, departmentRequestDto);
	}
	
	@DeleteMapping("/{id}")
	public void deleteDepartment(@PathVariable Long id) {
		
		departmentService.deleteDepartment(id);
	}
}
			
	


