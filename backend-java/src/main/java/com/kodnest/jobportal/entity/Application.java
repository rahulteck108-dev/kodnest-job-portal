package com.kodnest.jobportal.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "applications")
public class Application {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "job_title")
    private String jobTitle;

    private String company;
    private String name;
    private String email;
    private String phone;
    private Integer experience;
    
    private String status = "Pending";

    @Column(name = "created_at", insertable = false, updatable = false)
    private String createdAt;
}
