package com.example.employeemanagementsystem.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.employeemanagementsystem.dto.LoginRequestDto;
import com.example.employeemanagementsystem.dto.LoginResponseDto;
import com.example.employeemanagementsystem.dto.UserRequestDto;
import com.example.employeemanagementsystem.dto.UserResponseDto;
import com.example.employeemanagementsystem.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
@Validated
public class UserController {
	
	private UserService userService;
	
	public UserController(UserService userService) {
		this.userService = userService;
	}
	
	@PostMapping("/register")
	public ResponseEntity<UserResponseDto> registerUser(@Valid @RequestBody UserRequestDto userRequestDto) {
		
		UserResponseDto response = userService.registerUser(userRequestDto);
		
		return new ResponseEntity<>(response, HttpStatus.CREATED);
	}
	
	@PostMapping("/login")
	public ResponseEntity<LoginResponseDto> login(
			@Valid @RequestBody LoginRequestDto loginRequestDto) {
		
		LoginResponseDto response = userService.login(loginRequestDto);
		
		return ResponseEntity.ok(response);
	}
			

}
