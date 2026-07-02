# Emp_Mgmt_System
Fullstack Employee management system


A simple Full Stack CRUD (Create, Read, Update, Delete) application built using Spring Boot and React. The application allows users to manage employee records by adding, viewing, updating, and deleting employee details.

---

## Features

- Add a new employee
- View all employees
- Update existing employee details
- Delete employee records
- RESTful API integration
- Responsive frontend using React
- Cross-Origin Resource Sharing (CORS) enabled

---

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate ORM
- MySQL
- Maven

### Frontend
- React.js
- Axios
- JavaScript (ES6)
- HTML5
- CSS3

### Database
- MySQL

### Tools
- Eclipse / Spring Tool Suite (STS)
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub

---

## Project Structure

### Backend

```
src
 ├── controller
 │     └── EmployeeController.java
 ├── entity
 │     └── Employee.java
 ├── repository
 │     └── EmployeeRepository.java
 ├── service
 │     ├── EmployeeService.java
 │     └── EmployeeServiceImpl.java
 └── EmployeeManagementApplication.java
```

### Frontend

```
src
 ├── components
 │     ├── EmployeeForm.jsx
 │     └── EmployeeList.jsx
 ├── services
 │     └── EmployeeServices.jsx
 ├── App.js
 ├── App.css
 └── index.js
```

---

## Employee Entity

| Field | Type |
|--------|------|
| eid | Long |
| ename | String |
| edpart | String |
| esal | int |

---

## REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/employees` | Get all employees |
| POST | `/employees` | Add new employee |
| PUT | `/employees/{id}` | Update employee |
| DELETE | `/employees/{id}` | Delete employee |

---

## Installation

### Backend

1. Clone the repository

```
git clone <repository-url>
```

2. Open the Spring Boot project in Eclipse or STS.

3. Configure MySQL database in `application.properties`.

```
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

4. Run the Spring Boot application.

Backend runs on:

```
http://localhost:8080
```

---

### Frontend

1. Navigate to the React project.

```
cd employee-management-frontend
```

2. Install dependencies.

```
npm install
```

3. Start the React application.

```
npm start
```

Frontend runs on:

```
http://localhost:3001
```

---

## API Flow

1. User enters employee details.
2. React sends HTTP requests using Axios.
3. Spring Boot REST Controller receives the request.
4. Service layer processes business logic.
5. Repository communicates with MySQL using JPA/Hibernate.
6. Updated data is returned to the React frontend.

---

## Screens

- Add Employee Form
- Employee List
- Edit Employee
- Delete Employee

---

## Future Enhancements

- Search employees
- Pagination
- Sorting
- Form validation
- Login & Authentication
- Role-based authorization
- Responsive UI improvements
- Docker deployment
- Unit and Integration Testing

---

## Learning Outcomes

This project demonstrates:

- Full Stack Java Development
- REST API development
- CRUD operations
- Spring Boot architecture
- React Hooks (`useState`, `useEffect`)
- Axios API integration
- MySQL database connectivity
- JPA & Hibernate
- MVC Architecture
- State Management in React

---

## Author

**Bhagyashree Sanklipur**
