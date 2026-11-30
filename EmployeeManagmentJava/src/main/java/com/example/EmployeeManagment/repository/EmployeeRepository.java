
package com.example.EmployeeManagment.repository;

import com.example.EmployeeManagment.entity.employee;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository
        extends JpaRepository<employee, Long> {

    @Query("""
        SELECT e FROM employee e
        WHERE
            :search IS NULL
            OR :search = ''
            OR LOWER(e.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(e.email) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(e.department) LIKE LOWER(CONCAT('%', :search, '%'))
        """)
    Page<employee> searchEmployees(
            @Param("search") String search,
            Pageable pageable
    );

}
