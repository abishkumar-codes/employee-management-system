package com.example.employeemanagementsystem.dto;

import jakarta.validation.constraints.NotBlank;

public class DepartmentRequestDto {
	
	@NotBlank(message = "Department Name is required")
	private String departmentName;
	
	@NotBlank(message = "Department code is required")
	private String departmentCode;
	
	@NotBlank(message = "Department Location is required")
	private String departmentLocation;
	
	public DepartmentRequestDto() {
		
	}
	
	public DepartmentRequestDto(String departmentName, String departmentCode, String departmentLocation) {
		this.departmentName = departmentName;
		this.departmentCode = departmentCode;
		this.departmentLocation = departmentLocation;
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
	    
}
