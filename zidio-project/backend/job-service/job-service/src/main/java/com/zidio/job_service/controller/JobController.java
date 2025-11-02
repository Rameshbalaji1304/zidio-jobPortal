package com.zidio.job_service.controller;

import com.zidio.job_service.dto.JobRequest;
import com.zidio.job_service.entity.Job;
import com.zidio.job_service.service.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @PostMapping
    public ResponseEntity<Job> createJob(@Valid @RequestBody JobRequest request) {
        Job created = jobService.postJob(request);
        return ResponseEntity.ok(created);
    }
}