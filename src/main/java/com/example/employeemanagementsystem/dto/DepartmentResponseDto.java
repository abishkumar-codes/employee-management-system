package com.example.employeemanagementsystem.dto;

import java.util.ArrayList;
import java.util.List;

public class DepartmentResponseDto {

    private Long id;
    private String departmentName;
    private String departmentCode;
    private String departmentLocation;

    // Employees List
    private List<EmployeeSummaryDto> employees = new ArrayList<>();

    public DepartmentResponseDto() {

    }

    public DepartmentResponseDto(Long id,
                                 String departmentName,
                                 String departmentCode,
                                 String departmentLocation,
                                 List<EmployeeSummaryDto> employees) {

        this.id = id;
        this.departmentName = departmentName;
        this.departmentCode = departmentCode;
        this.departmentLocation = departmentLocation;
        this.employees = employees;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getDepartmentCode() {
        return departmentCode;
    }

    public void setDepartmentCode(String departmentCode) {
        this.departmentCode = departmentCode;
    }

    public String getDepartmentLocation() {
        return departmentLocation;
    }

    public void setDepartmentLocation(String departmentLocation) {
        this.departmentLocation = departmentLocation;
    }

    public List<EmployeeSummaryDto> getEmployees() {
        return employees;
    }

    public void setEmployees(List<EmployeeSummaryDto> employees) {
        this.employees = employees;
    }

}