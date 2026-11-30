
package com.example.EmployeeManagment.service;

import com.example.EmployeeManagment.entity.employee;
import com.example.EmployeeManagment.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Save Employee
    public employee saveEmployee(employee employee) {
        return employeeRepository.save(employee);
    }

    // Get All Employees (existing method)
    public List<employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Search and Pagination
    public Page<employee> searchEmployees(
            String search,
            int page,
            int size) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("id").ascending()
        );

        return employeeRepository.searchEmployees(search, pageable);
    }

    // Get Employee By ID
    public employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Employee not found with ID: " + id));
    }

    // Update Employee
    public employee updateEmployee(Long id, employee updatedEmployee) {

        employee existingEmployee = getEmployeeById(id);

        existingEmployee.setName(updatedEmployee.getName());
        existingEmployee.setEmail(updatedEmployee.getEmail());
        existingEmployee.setDepartment(updatedEmployee.getDepartment());
        existingEmployee.setSalary(updatedEmployee.getSalary());

        return employeeRepository.save(existingEmployee);
    }

    // Delete Employee
    public void deleteEmployee(Long id) {

        if (!employeeRepository.existsById(id)) {
            throw new RuntimeException("Employee not found with ID: " + id);
        }

        employeeRepository.deleteById(id);
    }
}
