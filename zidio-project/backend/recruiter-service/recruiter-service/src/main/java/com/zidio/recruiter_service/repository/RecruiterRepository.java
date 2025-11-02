package com.zidio.recruiter_service.repository;



import com.zidio.recruiter_service.entity.Recruiter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface RecruiterRepository extends JpaRepository<Recruiter, Long> {
}
