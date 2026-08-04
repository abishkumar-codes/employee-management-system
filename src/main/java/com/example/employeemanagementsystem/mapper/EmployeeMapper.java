package com.example.employeemanagementsystem.mapper;

import com.example.employeemanagementsystem.dto.EmployeeResponseDto;
import com.example.employeemanagementsystem.entity.Employee;

public class EmployeeMapper {

    // Entity -> Response DTO
    public static EmployeeResponseDto mapToEmployeeResponseDto(Employee employee) {

        EmployeeResponseDto employeeResponseDto = new EmployeeResponseDto();

        employeeResponseDto.setId(employee.getId());
        employeeResponseDto.setName(employee.getName());
        employeeResponseDto.setEmail(employee.getEmail());
        employeeResponseDto.setSalary(employee.getSalary());

        if (employee.getDepartment() != null) {

            employeeResponseDto.setDepartmentId(employee.getDepartment().getId());

            employeeResponseDto.setDepartmentName(
                    employee.getDepartment().getDepartmentName());
        }

        return employeeResponseDto;
    }

}