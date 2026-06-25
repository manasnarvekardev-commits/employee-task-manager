import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  employeeForm!: FormGroup;

  employees: Employee[] = [];

  selectedEmployeeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    console.log("ngOnInit running");
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required]
    });

    this.loadEmployees();
  }

  loadEmployees(): void {

    console.log("loadEmployees called");

    this.employeeService
      .getAllEmployees()
      .subscribe({
        next: data => {
          console.log("DATA:", data);
          this.employees = data;
        },
        error: err => {
          console.error("ERROR:", err);
        }
      });
  }

  onSubmit(): void {

    if (this.employeeForm.invalid) {
      return;
    }

    const employee: Employee =
      this.employeeForm.value;

    if (this.selectedEmployeeId) {

      this.employeeService
        .updateEmployee(
          this.selectedEmployeeId,
          employee
        )
        .subscribe(() => {

          this.loadEmployees();

          this.employeeForm.reset();

          this.selectedEmployeeId = null;
        });

    } else {

      this.employeeService
        .createEmployee(employee)
        .subscribe(() => {

          this.loadEmployees();

          this.employeeForm.reset();
        });
    }
  }

  editEmployee(employee: Employee): void {

    this.selectedEmployeeId =
      employee.id!;

    this.employeeForm.patchValue({
      name: employee.name,
      email: employee.email,
      department: employee.department
    });
  }

  deleteEmployee(id: number): void {

    this.employeeService
      .deleteEmployee(id)
      .subscribe(() => {
        this.loadEmployees();
      });
  }

  cancelEdit(): void {

    this.selectedEmployeeId = null;

    this.employeeForm.reset();
  }
}
