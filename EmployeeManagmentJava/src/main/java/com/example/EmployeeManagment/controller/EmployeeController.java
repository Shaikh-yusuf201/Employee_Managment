
package com.example.EmployeeManagment.controller;

import com.example.EmployeeManagment.entity.employee;
import com.example.EmployeeManagment.service.EmployeeService;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // POST - Add Employee
    @PostMapping
    public employee addEmployee(@RequestBody employee employee) {
        return employeeService.saveEmployee(employee);
    }

    // GET - Get All Employees (existing)
    @GetMapping
    public List<employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // GET - Search and Pagination
    @GetMapping("/search")
    public Page<employee> searchEmployees(

            @RequestParam(defaultValue = "") String search,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size) {

        return employeeService.searchEmployees(search, page, size);
    }

    // GET - Get Employee By ID
    @GetMapping("/{id}")
    public employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    // PUT - Update Employee
    @PutMapping("/{id}")
    public employee updateEmployee(
            @PathVariable Long id,
            @RequestBody employee employee) {

        return employeeService.updateEmployee(id, employee);
    }

    // DELETE - Delete Employee
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
    }
}
