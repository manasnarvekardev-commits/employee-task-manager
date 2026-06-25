package com.manas.employeetaskmanager.service;

import com.manas.employeetaskmanager.dto.TaskRequest;
import com.manas.employeetaskmanager.dto.TaskResponse;
import com.manas.employeetaskmanager.entity.Employee;
import com.manas.employeetaskmanager.entity.Task;
import com.manas.employeetaskmanager.repository.EmployeeRepository;
import com.manas.employeetaskmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;

    public Task createTask(TaskRequest request) {

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Task task = new Task();

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setEmployee(employee);

        return taskRepository.save(task);
    }

    public List<TaskResponse> getAllTasks() {

        return taskRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<TaskResponse> getTasksByEmployeeId(Long employeeId) {

        return taskRepository.findTasksByEmployeeId(employeeId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private TaskResponse mapToResponse(Task task) {

        TaskResponse response = new TaskResponse();

        response.setId(task.getId());
        response.setTitle(task.getTitle());
        response.setDescription(task.getDescription());

        if (task.getEmployee() != null) {
            response.setEmployeeId(task.getEmployee().getId());
            response.setEmployeeName(task.getEmployee().getName());
        }

        return response;
    }
}