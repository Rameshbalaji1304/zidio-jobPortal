package com.zidio.student_service.controller;


import com.zidio.student_service.dto.StudentRequest;
import com.zidio.student_service.dto.StudentResponse;
import com.zidio.student_service.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {
    private final StudentService service;

    @PostMapping
    public StudentResponse create(@RequestBody StudentRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public StudentResponse update(@PathVariable Long id, @RequestBody StudentRequest req) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/{id}")
    public StudentResponse getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping
    public List<StudentResponse> getAll() {
        return service.getAll();
    }
}