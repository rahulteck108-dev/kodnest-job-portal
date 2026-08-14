package com.kodnest.jobportal.controller;

import com.kodnest.jobportal.entity.Progress;
import com.kodnest.jobportal.repository.ProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    @Autowired
    private ProgressRepository progressRepository;

    @PostMapping
    public ResponseEntity<?> saveProgress(@RequestBody Progress progress) {
        try {
            Optional<Progress> existing = progressRepository.findByUserIdAndTopicId(progress.getUserId(), progress.getTopicId());
            if (existing.isPresent()) {
                Progress toUpdate = existing.get();
                toUpdate.setCompleted(progress.getCompleted());
                progressRepository.save(toUpdate);
            } else {
                progressRepository.save(progress);
            }
            Map<String, String> response = new HashMap<>();
            response.put("message", "Progress saved successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.internalServerError().body(error);
        }
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getProgress(@PathVariable Long userId) {
        try {
            List<Progress> progressList = progressRepository.findByUserId(userId);
            return ResponseEntity.ok(progressList);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.internalServerError().body(error);
        }
    }
}
