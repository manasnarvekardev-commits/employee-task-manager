package com.manas.employeetaskmanager.controller;

import com.manas.employeetaskmanager.dto.TaskRequest;
import com.manas.employeetaskmanager.dto.TaskResponse;
import com.manas.employeetaskmanager.entity.Task;
import com.manas.employeetaskmanager.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public Task createTask(@Valid @RequestBody TaskRequest request) {
        return taskService.createTask(request);
    }

    @GetMapping
    public List<TaskResponse> getAllTasks() {
        return taskService.getAllTasks();
    }

    @GetMapping("/employee/{employeeId}")
    public List<TaskResponse> getTasksByEmployeeId(
            @PathVariable Long employeeId) {

        return taskService.getTasksByEmployeeId(employeeId);
    }
}