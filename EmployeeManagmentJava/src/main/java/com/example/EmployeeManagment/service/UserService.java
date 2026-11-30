
package com.example.EmployeeManagment.service;

import com.example.EmployeeManagment.entity.User;
import com.example.EmployeeManagment.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Find user by email
    public Optional<User> findByEmail(String email) {

        return userRepository.findByEmail(email);
    }

    // Check whether email already exists
    public boolean existsByEmail(String email) {

        return userRepository.existsByEmail(email);
    }

    // Save user
    public User saveUser(User user) {

        return userRepository.save(user);
    }

    // Create initial ADMIN account
    public void createAdmin(String username, String email, String rawPassword) {

        if (userRepository.existsByEmail(email)) {

            System.out.println("Admin account already exists.");

            return;
        }

        User admin = new User();

        admin.setUsername(username);
        admin.setEmail(email);

        // Hash password using BCrypt
        admin.setPassword(passwordEncoder.encode(rawPassword));

        admin.setRole("ADMIN");

        userRepository.save(admin);

        System.out.println("Initial ADMIN account created successfully.");
    }


    // Create a USER account securely
    public void createUserIfAbsent(
            String username,
            String email,
            String rawPassword) {

        if (userRepository.existsByEmail(email)) {

            System.out.println("USER account already exists.");

            return;
        }

        User user = new User();

        user.setUsername(username);
        user.setEmail(email);

        // Encode password using BCrypt
        user.setPassword(passwordEncoder.encode(rawPassword));

        user.setRole("USER");

        userRepository.save(user);

        System.out.println("USER account created successfully.");
    }


}
