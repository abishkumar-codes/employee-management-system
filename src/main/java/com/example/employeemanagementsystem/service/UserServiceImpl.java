package com.example.employeemanagementsystem.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.employeemanagementsystem.dto.LoginRequestDto;
import com.example.employeemanagementsystem.dto.LoginResponseDto;
import com.example.employeemanagementsystem.dto.UserRequestDto;
import com.example.employeemanagementsystem.dto.UserResponseDto;
import com.example.employeemanagementsystem.entity.User;
import com.example.employeemanagementsystem.mapper.UserMapper;
import com.example.employeemanagementsystem.repository.UserRepository;
import com.example.employeemanagementsystem.security.JwtService;

@Service
public class UserServiceImpl implements UserService {
	
	private UserRepository userRepository;
	private PasswordEncoder passwordEncoder;
	private AuthenticationManager authenticationManager;
	private JwtService jwtService;

	public UserServiceImpl(UserRepository userRepository,
			PasswordEncoder passwordEncoder,
			AuthenticationManager authenticationManager,
			JwtService jwtService) {
		
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.authenticationManager = authenticationManager;
		this.jwtService = jwtService;
	}
			
	
	@Override
	public UserResponseDto registerUser(UserRequestDto userRequestDto) {
		
		User user = UserMapper.mapToUser(userRequestDto);
		
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		
		User savedUser = userRepository.save(user);
		
		return UserMapper.mapToUserResponseDto(savedUser);
	}
	

@Override
public LoginResponseDto login(LoginRequestDto loginRequestDto) {

    authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                    loginRequestDto.getUsername(),
                    loginRequestDto.getPassword()
            )
    );

    User user = userRepository.findByUsername(
            loginRequestDto.getUsername()
    ).orElseThrow(() -> new RuntimeException("User not found"));

    String token = jwtService.generateToken(
            user.getUsername(),
            user.getRole()
    );

    return new LoginResponseDto(token);
}

}


