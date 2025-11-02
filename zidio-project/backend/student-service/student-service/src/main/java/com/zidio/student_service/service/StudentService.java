package com.zidio.student_service.service;

import com.zidio.student_service.dto.StudentRequest;
import com.zidio.student_service.dto.StudentResponse;

import java.util.List;

public interface StudentService {
    StudentResponse create(StudentRequest request);
    StudentResponse update(Long id, StudentRequest request);
    void delete(Long id);
    StudentResponse getById(Long id);
    List<StudentResponse> getAll();
}