package com.manas.employeetaskmanager.service;

import com.manas.employeetaskmanager.entity.Employee;
import com.manas.employeetaskmanager.exception.EmployeeNotFoundException;
import com.manas.employeetaskmanager.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee createEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id).orElseThrow(() -> new EmployeeNotFoundException(id));
    }

    public Employee updateEmployee(Long id, Employee updatedEmployee) {

        Employee existingEmployee =
                employeeRepository.findById(id) .orElseThrow(() -> new EmployeeNotFoundException(id));

        existingEmployee.setName(updatedEmployee.getName());
        existingEmployee.setEmail(updatedEmployee.getEmail());
        existingEmployee.setDepartment(updatedEmployee.getDepartment());

        return employeeRepository.save(existingEmployee);
    }

    public void deleteEmployee(Long id) {
        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() -> new EmployeeNotFoundException(id));

        employeeRepository.delete(employee);
    }

    public List<Employee> getEmployeesWithTasks() {
        return employeeRepository.findEmployeesWithTasks();
    }
}