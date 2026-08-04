package com.example.employeemanagementsystem.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.employeemanagementsystem.dto.DepartmentRequestDto;
import com.example.employeemanagementsystem.dto.DepartmentResponseDto;
import com.example.employeemanagementsystem.entity.Department;
import com.example.employeemanagementsystem.exception.DepartmentNotFoundException;
import com.example.employeemanagementsystem.mapper.DepartmentMapper;
import com.example.employeemanagementsystem.repository.DepartmentRepository;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    private DepartmentRepository departmentRepository;

    public DepartmentServiceImpl(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Override
    public DepartmentResponseDto saveDepartment(DepartmentRequestDto departmentRequestDto) {

        Department department = DepartmentMapper.mapToDepartment(departmentRequestDto);

        Department savedDepartment = departmentRepository.save(department);

        return DepartmentMapper.mapToDepartmentResponseDto(savedDepartment);
    }

    @Override
    public List<DepartmentResponseDto> getAllDepartments() {

        List<Department> departments = departmentRepository.findAll();

        List<DepartmentResponseDto> departmentResponseDtos = new ArrayList<>();

        for (Department department : departments) {
            departmentResponseDtos.add(
                    DepartmentMapper.mapToDepartmentResponseDto(department));
        }

        return departmentResponseDtos;
    }

    @Override
    public DepartmentResponseDto getDepartmentById(Long id) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException("Department not found with id : " + id));

        return DepartmentMapper.mapToDepartmentResponseDto(department);
    }

    @Override
    public DepartmentResponseDto updateDepartment(Long id,
            DepartmentRequestDto departmentRequestDto) {

        Department existingDepartment = departmentRepository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException("Department not found with id : " + id));

        existingDepartment.setDepartmentName(departmentRequestDto.getDepartmentName());
        existingDepartment.setDepartmentCode(departmentRequestDto.getDepartmentCode());
        existingDepartment.setDepartmentLocation(departmentRequestDto.getDepartmentLocation());

        Department updatedDepartment = departmentRepository.save(existingDepartment);

        return DepartmentMapper.mapToDepartmentResponseDto(updatedDepartment);
    }

    @Override
    public void deleteDepartment(Long id) {

        departmentRepository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException("Department not found with id : " + id));

        departmentRepository.deleteById(id);
    }

}