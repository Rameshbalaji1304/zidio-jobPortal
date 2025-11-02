package com.zidio.job_service.service;

import com.zidio.job_service.dto.JobRequest;
import com.zidio.job_service.entity.Job;
import com.zidio.job_service.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final JobEventProducer jobEventProducer;

    @Override
    @Transactional
    public Job postJob(JobRequest request) {
        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .companyName(request.getCompany())
                .salary(request.getSalary())       // 💰 Added
                .jobType(request.getJobType())     // 🧑‍💼 Added
                .build();

        Job savedJob = jobRepository.save(job);

        // 🔥 Send Kafka notification event
        jobEventProducer.sendJobNotification(
                "New Job Posted",
                "A new " + savedJob.getJobType() + " job '" + savedJob.getTitle() +
                        "' with salary ₹" + savedJob.getSalary() +
                        " has been posted by " + savedJob.getCompanyName(),
                "student@gmail.com"
        );

        return savedJob;
    }
}