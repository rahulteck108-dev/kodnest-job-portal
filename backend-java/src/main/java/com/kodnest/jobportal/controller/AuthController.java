package com.kodnest.jobportal.controller;

import com.kodnest.jobportal.entity.User;
import com.kodnest.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@ModelAttribute User user, @RequestParam(value = "resumeFile", required = false) MultipartFile resumeFile) {
        if (user.getName() == null || user.getEmail() == null || user.getPassword() == null) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Name, Email and Password are required");
            return ResponseEntity.badRequest().body(error);
        }

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Email already exists");
            return ResponseEntity.badRequest().body(error);
        }
        
        if (user.getPhone() != null && !user.getPhone().isEmpty()) {
            Optional<User> existingPhone = userRepository.findByPhone(user.getPhone());
            if (existingPhone.isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Phone number already exists");
                return ResponseEntity.badRequest().body(error);
            }
        }

        if (resumeFile != null && !resumeFile.isEmpty()) {
            try {
                String uploadDir = "uploads/resumes/";
                Path uploadPath = Paths.get(uploadDir);
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }
                
                String fileName = System.currentTimeMillis() + "_" + resumeFile.getOriginalFilename();
                Path filePath = uploadPath.resolve(fileName);
                Files.copy(resumeFile.getInputStream(), filePath);
                user.setResume(fileName);
            } catch (IOException e) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Could not upload the file: " + e.getMessage());
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
            }
        }

        User savedUser = userRepository.save(user);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("userId", savedUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        String identifier = loginUser.getEmail(); // frontend might send email or phone in the email field
        Optional<User> user;
        
        if (identifier != null && identifier.contains("@")) {
            user = userRepository.findByEmailAndPassword(identifier, loginUser.getPassword());
        } else {
            user = userRepository.findByPhoneAndPassword(identifier, loginUser.getPassword());
        }
        
        if (user.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid credentials");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        
        Map<String, Object> userData = new HashMap<>();
        userData.put("id", user.get().getId());
        userData.put("name", user.get().getName());
        userData.put("email", user.get().getEmail());
        userData.put("phone", user.get().getPhone());
        
        response.put("user", userData);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        String identifier = request.get("identifier");
        String newPassword = request.get("newPassword");

        if (identifier == null || newPassword == null || identifier.isEmpty() || newPassword.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Email/Phone and new password are required");
            return ResponseEntity.badRequest().body(error);
        }

        Optional<User> user;
        if (identifier.contains("@")) {
            user = userRepository.findByEmail(identifier);
        } else {
            user = userRepository.findByPhone(identifier);
        }

        if (user.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "User not found with provided email or phone");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        User existingUser = user.get();
        existingUser.setPassword(newPassword);
        userRepository.save(existingUser);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Password reset successfully");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/google-demo")
    public ResponseEntity<?> googleDemoLogin() {
        String email = "demo.google@example.com";
        Optional<User> user = userRepository.findByEmail(email);
        User googleUser;
        
        if (user.isEmpty()) {
            googleUser = new User();
            googleUser.setName("Google Demo User");
            googleUser.setEmail(email);
            googleUser.setPassword("dummy_google_pass_" + System.currentTimeMillis());
            googleUser = userRepository.save(googleUser);
        } else {
            googleUser = user.get();
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Google Login successful (Simulated)");
        
        Map<String, Object> userData = new HashMap<>();
        userData.put("id", googleUser.getId());
        userData.put("name", googleUser.getName());
        userData.put("email", googleUser.getEmail());
        
        response.put("user", userData);
        return ResponseEntity.ok(response);
    }
}
