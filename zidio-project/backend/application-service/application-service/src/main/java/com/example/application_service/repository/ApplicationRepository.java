package com.example.application_service.repository;


import com.example.application_service.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentId(Long studentId);
    List<Application> findByRecruiterId(Long recruiterId);
    boolean existsByStudentIdAndJobId(Long studentId, Long jobId);
}
