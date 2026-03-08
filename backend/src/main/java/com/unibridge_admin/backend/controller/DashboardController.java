package com.unibridge_admin.backend.controller;

import com.unibridge_admin.backend.model.User;
import com.unibridge_admin.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin") // Changed from /api/users to avoid the clash
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users") // This will now be accessible at /api/admin/users
    public List<User> getUsers() {
        return userRepository.findAll();
    }
}