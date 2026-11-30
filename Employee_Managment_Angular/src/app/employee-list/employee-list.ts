
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-list.html'
})

export class EmployeeList implements OnInit {

  employees: Employee[] = [];

  // Search
  searchTerm = '';

  // Pagination
  currentPage = 0;
  pageSize = 10;

  totalElements = 0;
  totalPages = 0;

  errorMessage = '';
  successMessage = '';

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  // Check ADMIN role
  isAdmin(): boolean {
    return this.authService.getRole() === 'ADMIN';
  }

  // GET - Search and Pagination
  getEmployees(): void {

    this.employeeService.getEmployeesPage(
      this.searchTerm,
      this.currentPage,
      this.pageSize
    ).subscribe({

      next: (data) => {

        this.employees = data.content;

        this.totalElements = data.totalElements;
        this.totalPages = data.totalPages;

        this.errorMessage = '';

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('GET EMPLOYEES ERROR:', error);

        this.errorMessage = 'Unable to fetch employees.';

        this.cdr.detectChanges();

      }

    });

  }

  // Search employees
  onSearch(): void {
    this.currentPage = 0;
    this.getEmployees();
  }

  // Change page size
  onPageSizeChange(): void {
    this.currentPage = 0;
    this.getEmployees();
  }

  // Previous page
  previousPage(): void {

    if (this.currentPage > 0) {
      this.currentPage--;
      this.getEmployees();
    }

  }

  // Next page
  nextPage(): void {

    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.getEmployees();
    }

  }

  // Go to selected page
  goToPage(page: number): void {

    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.getEmployees();
    }

  }

  // Generate page numbers
  get pageNumbers(): number[] {

    return Array.from(
      { length: this.totalPages },
      (_, index) => index
    );

  }

  // DELETE - Delete Employee
  deleteEmployee(id: number): void {

    if (!this.isAdmin()) {
      return;
    }

    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) {
      return;
    }

    this.employeeService.deleteEmployee(id).subscribe({

      next: () => {

        this.successMessage = 'Employee deleted successfully!';
        this.errorMessage = '';

        // Reload current page
        this.getEmployees();

      },

      error: (error) => {

        console.error('DELETE API ERROR:', error);

        this.errorMessage = 'Unable to delete employee.';

        this.cdr.detectChanges();

      }

    });

  }

  // LOGOUT
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
