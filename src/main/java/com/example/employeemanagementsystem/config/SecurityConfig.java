package com.example.employeemanagementsystem.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.example.employeemanagementsystem.security.JwtAuthenticationFilter;


@Configuration
public class SecurityConfig {
	
	private JwtAuthenticationFilter jwtAuthenticationFilter;
	
	public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
		this.jwtAuthenticationFilter = jwtAuthenticationFilter;
	}
	
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
		System.out.println("SecurityConfig Loaded");
		http
		.csrf(csrf -> csrf.disable())
		.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
		.authorizeHttpRequests(auth -> auth
				// Frontend pages - Public Access
				.requestMatchers(
					    "/",
					    "/index.html",
					    "/login.html",
					    "/register.html",
					    "/dashboard.html",
					    "/employees.html",
					    "/employee-form.html",
					    "/departments.html",
					    "/department-form.html",
					    "/css/**",
					    "/js/**",
					    "/favicon.ico"
					).permitAll()
				.requestMatchers("/api/users/register", "/api/users/login").permitAll()
				
				//GET request -> USER and ADMIN both
				.requestMatchers(HttpMethod.GET, "/api/employees/**")
				.hasAnyRole("USER", "ADMIN")
				
				.requestMatchers(HttpMethod.GET, "/api/departments/**")
				.hasAnyRole("USER", "ADMIN")
				
				//POST request - only ADMIN
				.requestMatchers(HttpMethod.POST, "/api/employees")
				.hasRole("ADMIN")
				
				//PUT request - only ADMIN
				.requestMatchers(HttpMethod.PUT, "/api/employees/**")
				.hasRole("ADMIN")
				
				//DELETE request - only ADMIN
				.requestMatchers(HttpMethod.DELETE, "/api/employees/**")
				.hasRole("ADMIN")
					
				//anyone after login 
				.anyRequest().authenticated())
		.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
		
		.httpBasic(httpBasic -> httpBasic.disable());
		
		return http.build();
				
	}
	
	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	public AuthenticationManager authenticationManager(
			AuthenticationConfiguration configuration) throws Exception {
		
		return configuration.getAuthenticationManager();
	}
			

}
