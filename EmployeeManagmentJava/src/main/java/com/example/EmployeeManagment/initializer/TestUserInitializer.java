
package com.example.EmployeeManagment.initializer;

import com.example.EmployeeManagment.service.UserService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class TestUserInitializer implements CommandLineRunner {

    private final UserService userService;

    @Value("${app.test-user.username:}")
    private String username;

    @Value("${app.test-user.email:}")
    private String email;

    @Value("${app.test-user.password:}")
    private String password;

    public TestUserInitializer(UserService userService) {
        this.userService = userService;
    }

    @Override
    public void run(String... args) {

        // Skip if test-user credentials are not configured
        if (username.isBlank()
                || email.isBlank()
                || password.isBlank()) {

            System.out.println(
                    "Test USER credentials not configured. Skipping."
            );

            return;
        }

        userService.createUserIfAbsent(
                username,
                email,
                password
        );
    }
}
