package com.kodnest.jobportal.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(unique = true)
    private String email;
    
    @Column(unique = true)
    private String phone;
    
    private String experience;
    
    private String resume;
    
    private String password;

    @Column(name = "created_at", insertable = false, updatable = false)
    private String createdAt; // SQLite stores datetime as text usually
}
