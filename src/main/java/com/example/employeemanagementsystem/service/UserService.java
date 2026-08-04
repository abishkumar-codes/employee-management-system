package com.example.employeemanagementsystem.service;

import com.example.employeemanagementsystem.dto.LoginRequestDto;
import com.example.employeemanagementsystem.dto.LoginResponseDto;
import com.example.employeemanagementsystem.dto.UserRequestDto;
import com.example.employeemanagementsystem.dto.UserResponseDto;

public interface UserService {
	
	UserResponseDto registerUser(UserRequestDto userRequestDto);
	
	LoginResponseDto login(LoginRequestDto loginResponseDto);

}
