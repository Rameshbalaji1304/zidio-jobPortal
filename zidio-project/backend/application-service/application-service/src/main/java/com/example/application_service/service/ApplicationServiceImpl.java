package com.example.application_service.service;

import com.example.application_service.entity.Application;
import com.example.application_service.event.ApplicationEventProducer;
import com.example.application_service.repository.ApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository repository;
    private final ApplicationEventProducer eventProducer;

    @Override
    public Application apply(Application application) {
        application.setStudentId(application.getStudentId());
        application.setJobId(application.getJobId());
        application.setRecruiterId(application.getRecruiterId());
        application.setAppliedAt(LocalDateTime.now());
        application.setStatus(Application.Status.APPLIED);
        Application saved = repository.save(application);

        // Send event to Notification Service
        eventProducer.sendApplicationEvent(saved);
        return saved;
    }

    @Override
    public List<Application> getApplicationsByStudent(Long studentId) {
        return repository.findByStudentId(studentId);
    }

    @Override
    public List<Application> getApplicationsByRecruiter(Long recruiterId) {
        return repository.findByRecruiterId(recruiterId);
    }
    @Override
    public boolean hasStudentApplied(Long studentId, Long jobId) {
        return repository.existsByStudentIdAndJobId(studentId, jobId);
    }

    @Override
    public Application updateStatus(Long id, Application.Status status) {
        Application application = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        application.setStatus(status);
        Application updated = repository.save(application);

        // Trigger notification for status change
        eventProducer.sendApplicationEvent(updated);
        return updated;
    }
}
