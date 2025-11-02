package com.zidio.job_service.service;


import com.zidio.job_service.dto.JobRequest;
import com.zidio.job_service.entity.Job;

public interface JobService {
    Job postJob(JobRequest request);
}