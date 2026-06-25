import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { TaskRequest } from '../models/task-request';
import { TaskResponse } from '../models/task-response';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent implements OnInit {

  taskForm!: FormGroup;

  tasks: TaskResponse[] = [];
  employees: Employee[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      employeeId: ['', Validators.required]
    });

    this.loadEmployees();
    this.loadTasks();
  }

  loadEmployees(): void {

    this.employeeService
      .getAllEmployees()
      .subscribe({

        next: data => {
          this.employees = data;
        },

        error: err => {
          console.error(err);
        }

      });
  }

  loadTasks(): void {

    this.taskService
      .getAllTasks()
      .subscribe({
        next: data => {
          this.tasks = data;
        },
        error: err => {
          console.error(err);
        }
      });
  }

  onSubmit(): void {

    if (this.taskForm.invalid) {
      return;
    }

    const request: TaskRequest =
      this.taskForm.value;

    this.taskService
      .createTask(request)
      .subscribe(() => {

        this.loadTasks();

        this.taskForm.reset();
      });
  }

  deleteTask(id: number): void {

    this.taskService
      .deleteTask(id)
      .subscribe(() => {

        this.loadTasks();
      });
  }


}
