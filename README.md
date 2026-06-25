# Employee Task Manager

A Full Stack Employee Task Manager application built using Spring Boot and Angular. The application allows users to manage employees and assign tasks.

## Tech Stack

### Backend
- Java 17
- Spring Boot 3
- Spring Data JPA
- Hibernate
- PostgreSQL
- Maven

### Frontend
- Angular 17
- TypeScript
- HTML
- CSS
- Reactive Forms
- HttpClient

## Features

### Employee Management
- Create Employee
- View Employees
- Update Employee
- Delete Employee

### Task Management
- Create Task
- Assign Task to Employee
- View Tasks
- Delete Task

## Project Structure

```
employee-task-manager/
│
├── backend/
└── frontend/
```

## API Endpoints

### Employee APIs

| Method | Endpoint |
|--------|----------|
| GET | `/employees` |
| POST | `/employees` |
| PUT | `/employees/{id}` |
| DELETE | `/employees/{id}` |

### Task APIs

| Method | Endpoint |
|--------|----------|
| GET | `/tasks` |
| GET | `/tasks/employee/{employeeId}` |
| POST | `/tasks` |
| DELETE | `/tasks/{id}` |

## How to Run

### Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on:

```
http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
ng serve
```

Runs on:

```
http://localhost:4200
```

## Future Improvements

- Update Task
- Task Status
- Search & Filter
- Spring Security (JWT)
- Docker