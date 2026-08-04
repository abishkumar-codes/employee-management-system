package com.example.employeemanagementsystem.service;


import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.employeemanagementsystem.repository.UserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {
	
	private UserRepository userRepository;
	
	public CustomUserDetailsService(UserRepository userRepository) {
		this.userRepository = userRepository;
	}
	
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		
		com.example.employeemanagementsystem.entity.User user =
				userRepository.findByUsername(username)
				.orElseThrow(() ->
				new UsernameNotFoundException("User not found"));
		
		return new User(
				user.getUsername(),
				user.getPassword(),
				List.of(
						new SimpleGrantedAuthority("ROLE_" + user.getRole())
						));
				
				
				
	}
	

}
