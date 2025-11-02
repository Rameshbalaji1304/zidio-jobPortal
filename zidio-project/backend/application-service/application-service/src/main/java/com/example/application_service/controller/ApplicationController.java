package com.example.application_service.controller;

import com.example.application_service.entity.Application;
import com.example.application_service.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService service;

    @PostMapping
    public ResponseEntity<Application> apply(@RequestBody Application application) {
        return ResponseEntity.ok(service.apply(application));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Application>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(service.getApplicationsByStudent(studentId));
    }

    @GetMapping("/recruiter/{recruiterId}")
    public ResponseEntity<List<Application>> getByRecruiter(@PathVariable Long recruiterId) {
        return ResponseEntity.ok(service.getApplicationsByRecruiter(recruiterId));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Application> updateStatus(
            @PathVariable Long id,
            @RequestParam Application.Status status) {
        return ResponseEntity.ok(service.updateStatus(id, status));
    }
    @GetMapping("/check")
    public ResponseEntity<Boolean> checkIfApplied(
            @RequestParam Long studentId,
            @RequestParam Long jobId) {
        boolean applied = service.hasStudentApplied(studentId, jobId);
        return ResponseEntity.ok(applied);
    }
}