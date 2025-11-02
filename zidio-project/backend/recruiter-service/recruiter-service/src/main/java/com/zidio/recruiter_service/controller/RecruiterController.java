package com.zidio.recruiter_service.controller;


import com.zidio.recruiter_service.dto.RecruiterRequest;
import com.zidio.recruiter_service.dto.RecruiterResponse;
import com.zidio.recruiter_service.service.RecruiterService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recruiters")
@RequiredArgsConstructor
public class RecruiterController {
    private final RecruiterService service;

    @PostMapping
    public RecruiterResponse create(@RequestBody RecruiterRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public RecruiterResponse update(@PathVariable Long id, @RequestBody RecruiterRequest req) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/{id}")
    public RecruiterResponse getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping
    public List<RecruiterResponse> getAll() {
        return service.getAll();
    }
}