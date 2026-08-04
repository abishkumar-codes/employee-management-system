package com.example.employeemanagementsystem.controller;


import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.example.employeemanagementsystem.dto.EmployeeRequestDto;
import com.example.employeemanagementsystem.dto.EmployeeResponseDto;
import com.example.employeemanagementsystem.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/employees")
@Validated
public class EmployeeController {

    private EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Save Employee
    @PostMapping
    public ResponseEntity<EmployeeResponseDto> saveEmployee(
            @Valid @RequestBody EmployeeRequestDto employeeRequestDto) {

        EmployeeResponseDto savedEmployee =
                employeeService.saveEmployee(employeeRequestDto);

        return new ResponseEntity<>(savedEmployee, HttpStatus.CREATED);
    }

    // Get All Employees
    @GetMapping
    public ResponseEntity<Page<EmployeeResponseDto>> getAllEmployees(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
    

        Page<EmployeeResponseDto> employees =
                employeeService.getAllEmployees(page, size,sortBy, direction);

        return ResponseEntity.ok(employees);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<EmployeeResponseDto>> searchEmployeesByName(@RequestParam String name) {
    	
    	List<EmployeeResponseDto> employees = employeeService.searchEmployeesByName(name);
    	
    	return ResponseEntity.ok(employees);
    }
    
    @GetMapping("/email")
    public ResponseEntity<EmployeeResponseDto> searchEmployeeByEmail(@RequestParam String email) {
    	
    	EmployeeResponseDto employee = employeeService.searchEmployeeByEmail(email);
    	
    	return ResponseEntity.ok(employee);
    }
    
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<EmployeeResponseDto>> searchEmployeesByDepartment(@PathVariable Long departmentId) {
    	
    	List<EmployeeResponseDto> employees = employeeService.searchEmployeesByDepartment(departmentId);
    	
    	return ResponseEntity.ok(employees);
    }

    // Get Employee By Id
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponseDto> getEmployeeById(
            @PathVariable Long id) {

        EmployeeResponseDto employee =
                employeeService.getEmployeeById(id);

        return ResponseEntity.ok(employee);
    }

    // Update Employee
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponseDto> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequestDto employeeRequestDto) {

        EmployeeResponseDto updatedEmployee =
                employeeService.updateEmployee(id, employeeRequestDto);

        return ResponseEntity.ok(updatedEmployee);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmployee(
            @PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.ok("Employee deleted successfully.");
    }
}