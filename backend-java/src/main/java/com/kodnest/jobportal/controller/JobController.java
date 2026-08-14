package com.kodnest.jobportal.controller;

import com.kodnest.jobportal.entity.Job;
import com.kodnest.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow React frontend
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @GetMapping("/jobs")
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }
    
    @GetMapping(value = "/live-jobs", produces = "application/json")
    public ResponseEntity<String> getLiveJobs() {
        RestTemplate restTemplate = new RestTemplate();
        String url = "https://www.arbeitnow.com/api/job-board-api?search=india";
        try {
            String responseBody = restTemplate.getForObject(url, String.class);
            return ResponseEntity.ok(responseBody);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("{\"data\": []}");
        }
    }
}
