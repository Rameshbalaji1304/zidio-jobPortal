package com.example.application_service.service;



import com.example.application_service.entity.Application;

import java.util.List;

public interface ApplicationService {
    Application apply(Application application);
    List<Application> getApplicationsByStudent(Long studentId);
    List<Application> getApplicationsByRecruiter(Long recruiterId);
    Application updateStatus(Long id, Application.Status status);
    boolean hasStudentApplied(Long studentId, Long jobId);
}
