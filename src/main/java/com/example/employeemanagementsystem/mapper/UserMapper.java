package com.example.employeemanagementsystem.mapper;

import com.example.employeemanagementsystem.entity.User;

import com.example.employeemanagementsystem.dto.UserRequestDto;
import com.example.employeemanagementsystem.dto.UserResponseDto;

public class UserMapper {
	
	//Request dto - Entity
	public static User mapToUser(UserRequestDto userRequestDto) {
		
		User user = new User();
		
		user.setUsername(userRequestDto.getUsername());
		user.setPassword(userRequestDto.getPassword());
	
		//default role
		user.setRole("USER");
		
		return user;
	}
	
	 // Entity - Response DTO
    public static UserResponseDto mapToUserResponseDto(User user) {

        UserResponseDto userResponseDto = new UserResponseDto();

        userResponseDto.setId(user.getId());
        userResponseDto.setUsername(user.getUsername());
        userResponseDto.setRole(user.getRole());

        return userResponseDto;
    }

}
