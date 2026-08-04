package com.example.employeemanagementsystem.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import org.springframework.data.domain.Sort;

import com.example.employeemanagementsystem.dto.EmployeeRequestDto;
import com.example.employeemanagementsystem.dto.EmployeeResponseDto;
import com.example.employeemanagementsystem.entity.Department;
import com.example.employeemanagementsystem.entity.Employee;
import com.example.employeemanagementsystem.exception.DepartmentNotFoundException;
import com.example.employeemanagementsystem.exception.EmployeeNotFoundException;
import com.example.employeemanagementsystem.mapper.EmployeeMapper;
import com.example.employeemanagementsystem.repository.DepartmentRepository;
import com.example.employeemanagementsystem.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private EmployeeRepository employeeRepository;
    private DepartmentRepository departmentRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository,
                               DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    public EmployeeResponseDto saveEmployee(EmployeeRequestDto employeeRequestDto) {

        Department department = departmentRepository.findById(employeeRequestDto.getDepartmentId())
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + employeeRequestDto.getDepartmentId()));

        Employee employee = new Employee();

        employee.setName(employeeRequestDto.getName());
        employee.setEmail(employeeRequestDto.getEmail());
        employee.setSalary(employeeRequestDto.getSalary());
        employee.setDepartment(department);

        Employee savedEmployee = employeeRepository.save(employee);

        return EmployeeMapper.mapToEmployeeResponseDto(savedEmployee);
    }


    @Override
    public Page<EmployeeResponseDto> getAllEmployees(int page, int size,String sortBy, String direction) {
    	
    	Sort sort = direction.equalsIgnoreCase("asc")
    			? Sort.by(sortBy).ascending()
    			: Sort.by(sortBy).descending();		
    	
    	Pageable pageable = PageRequest.of(page, size, sort);
    	
    	Page<Employee> employeePage = employeeRepository.findAll(pageable);
    	
    	List<EmployeeResponseDto> employeeResponseDtos = new ArrayList<>();
    	
    	for(Employee employee : employeePage.getContent()) {
    		employeeResponseDtos.add(EmployeeMapper.mapToEmployeeResponseDto(employee));
    	}
    	
    	return new PageImpl<>(
    			employeeResponseDtos,
    			pageable,
    			employeePage.getTotalElements());
    			
     
    }

    @Override
    public EmployeeResponseDto getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new EmployeeNotFoundException("Employee not found with id : " + id));

        return EmployeeMapper.mapToEmployeeResponseDto(employee);
    }

    @Override
    public EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto employeeRequestDto) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new EmployeeNotFoundException("Employee not found with id : " + id));

        Department department = departmentRepository.findById(employeeRequestDto.getDepartmentId())
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + employeeRequestDto.getDepartmentId()));

        employee.setName(employeeRequestDto.getName());
        employee.setEmail(employeeRequestDto.getEmail());
        employee.setSalary(employeeRequestDto.getSalary());
        employee.setDepartment(department);

        Employee updatedEmployee = employeeRepository.save(employee);

        return EmployeeMapper.mapToEmployeeResponseDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {

        employeeRepository.findById(id)
                .orElseThrow(() ->
                        new EmployeeNotFoundException("Employee not found with id : " + id));

        employeeRepository.deleteById(id);
    }
    
    @Override
    public List<EmployeeResponseDto> searchEmployeesByName(String name) {

        List<Employee> employees =
                employeeRepository.findByNameContainingIgnoreCase(name);

        List<EmployeeResponseDto> employeeResponseDtos = new ArrayList<>();

        for (Employee employee : employees) {
            employeeResponseDtos.add(
                    EmployeeMapper.mapToEmployeeResponseDto(employee));
        }

        return employeeResponseDtos;
    }
    
    @Override
    public EmployeeResponseDto searchEmployeeByEmail(String email) {
    	
    	Employee employee = employeeRepository.findByEmail(email);
    	
    	if(employee == null) {
    		throw new EmployeeNotFoundException("Employee not found with email : " + email);
    	}
    	
    	return EmployeeMapper.mapToEmployeeResponseDto(employee);
    }
    
    @Override
    public List<EmployeeResponseDto> searchEmployeesByDepartment(Long departmentId) {

        // Check whether department exists or not
        departmentRepository.findById(departmentId)
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + departmentId));

        List<Employee> employees =
                employeeRepository.findByDepartmentId(departmentId);

        List<EmployeeResponseDto> employeeResponseDtos = new ArrayList<>();

        for (Employee employee : employees) {
            employeeResponseDtos.add(
                    EmployeeMapper.mapToEmployeeResponseDto(employee));
        }

        return employeeResponseDtos;
  
    	
    }
}