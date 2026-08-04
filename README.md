# Employee Management System

A backend REST API application built using Java, Spring Boot, Spring Data JPA, Hibernate, MySQL and Spring Security with JWT-based authentication and role-based authorization.

## 🚀 Features

- Employee CRUD Operations
- Department Management
- DTO Pattern
- Mapper Pattern
- Layered Architecture
- Bean Validation
- Global Exception Handling
- Pagination
- Sorting
- Employee Search
- MySQL Database Integration
- Spring Data JPA
- Hibernate
- Spring Security
- BCrypt Password Encoding
- User Registration
- User Login
- JWT Token Generation
- JWT Token Validation
- JWT Authentication Filter
- Role-Based Authorization

## 🛠️ Technologies Used

- Java 17
- Spring Boot 4.0.7
- Spring Data JPA
- Hibernate
- Spring Security
- JWT
- MySQL
- Maven
- Postman
- Eclipse
- Git & GitHub

## 🏗️ Project Architecture

The application follows a layered architecture:

Controller
↓
Service
↓
Repository
↓
Database

DTOs and Mapper are used to separate API request/response models from database entities.

## 📂 Project Structure

src/main/java/com/example/employeemanagementsystem

├── config
├── controller
├── dto
├── entity
├── exception
├── mapper
├── repository
├── security
└── service

## 🔐 Authentication & Authorization

The application uses JWT-based stateless authentication.

### Registration

Users can register using:

POST /api/users/register

Example Request:

{
    "username": "john",
    "password": "john123",
    "role": "USER"
}

### Login

POST /api/users/login

Example Request:

{
    "username": "john",
    "password": "john123"
}

After successful authentication, the application generates a JWT token.

The token must be sent with protected requests using the Authorization header:

Authorization: Bearer <JWT_TOKEN>

## 👥 Role-Based Authorization

### USER

USER can:

- View employees
- Search employees
- View employee details

### ADMIN

ADMIN can:

- View employees
- Create employees
- Update employees
- Delete employees

## 📌 API Endpoints

### Authentication APIs

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/users/register | Public |
| POST | /api/users/login | Public |

### Employee APIs

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/employees | USER / ADMIN |
| GET | /api/employees/{id} | USER / ADMIN |
| GET | /api/employees/search | USER / ADMIN |
| GET | /api/employees/email | USER / ADMIN |
| GET | /api/employees/department/{departmentId} | USER / ADMIN |
| POST | /api/employees | ADMIN |
| PUT | /api/employees/{id} | ADMIN |
| DELETE | /api/employees/{id} | ADMIN |

## 📄 Pagination & Sorting

Employee listing supports pagination and sorting.

Example:

GET /api/employees?page=0&size=5&sortBy=name&direction=asc

Supported parameters:

- page
- size
- sortBy
- direction

## 🔎 Search APIs

The application provides multiple employee search operations.

### Search by Name

GET /api/employees/search?name=john

### Search by Email

GET /api/employees/email?email=john@example.com

### Search by Department

GET /api/employees/department/{departmentId}

## 🧪 API Testing

The APIs were tested using Postman.

Authentication flow:

1. Register a user
2. Login using username and password
3. Receive JWT token
4. Add JWT token to the Authorization header
5. Access protected APIs
6. Verify role-based access

## 🔒 Security Flow

Client
↓
Login API
↓
AuthenticationManager
↓
UserDetailsService
↓
BCrypt Password Verification
↓
JWT Token Generation
↓
Client
↓
Bearer Token
↓
JwtAuthenticationFilter
↓
JWT Validation
↓
SecurityContext
↓
Role-Based Authorization
↓
Protected API

## ⚙️ How to Run

### 1. Clone the repository

git clone <YOUR_GITHUB_REPOSITORY_URL>

### 2. Open the project

Open the project in Eclipse or IntelliJ IDEA.

### 3. Configure MySQL

Create the required MySQL database.

Example:

employee_management_db

### 4. Configure Database Credentials

Update the database username and password in:

src/main/resources/application.properties

Do not commit real passwords or sensitive credentials to GitHub.

### 5. Run the Application

Run the Spring Boot application from Eclipse or IntelliJ IDEA.

### 6. Test APIs

Use Postman to test the available REST APIs.

## 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

- REST API development
- Spring Boot
- Layered Architecture
- DTO and Mapper Pattern
- JPA/Hibernate
- MySQL Database Integration
- Bean Validation
- Global Exception Handling
- Pagination and Sorting
- Spring Security
- BCrypt Password Encoding
- Authentication
- Authorization
- JWT Security
- Role-Based Access Control
- REST API Testing