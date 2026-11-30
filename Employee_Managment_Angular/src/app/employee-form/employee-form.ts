
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html'
})

export class EmployeeForm implements OnInit {

  employee: Employee = {
    name: '',
    email: '',
    department: '',
    salary: 0
  };

  employeeId: number | null = null;

  isEditMode = false;
  message = '';
  errorMessage = '';
  submitting = false;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.employeeId = Number(id);
      this.isEditMode = true;
      this.loadEmployee(this.employeeId);
    }

  }

  // GET - Load existing employee details
  loadEmployee(id: number): void {

    this.employeeService.getEmployeeById(id).subscribe({

      next: (data) => {

        this.employee = data;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('GET EMPLOYEE ERROR:', error);

        this.errorMessage = 'Unable to load employee details.';

        this.cdr.detectChanges();

      }

    });

  }

  // POST - Add OR PUT - Update
  submitForm(): void {

    if (this.submitting) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.message = '';

    const request = this.isEditMode && this.employeeId !== null
      ? this.employeeService.updateEmployee(
          this.employeeId,
          this.employee
        )
      : this.employeeService.addEmployee(this.employee);

    request.subscribe({

      next: (response) => {

        console.log('EMPLOYEE RESPONSE:', response);

        this.message = this.isEditMode
          ? 'Employee updated successfully!'
          : 'Employee added successfully!';

        this.submitting = false;

        this.cdr.detectChanges();

        this.router.navigate(['/employees']);

      },

      error: (error) => {

        console.error('SAVE/UPDATE ERROR:', error);

        this.errorMessage = this.isEditMode
          ? 'Failed to update employee.'
          : 'Failed to save employee.';

        this.submitting = false;

        this.cdr.detectChanges();

      }

    });

  }

  // Cancel
  cancel(): void {

    this.router.navigate(['/employees']);

  }

}
