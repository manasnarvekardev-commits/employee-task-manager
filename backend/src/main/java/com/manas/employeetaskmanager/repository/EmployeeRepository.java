package com.manas.employeetaskmanager.repository;

import com.manas.employeetaskmanager.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    @Query("""
       SELECT e
       FROM Employee e
       WHERE SIZE(e.tasks) > 0
       """)
    List<Employee> findEmployeesWithTasks();
}
