package com.zidio.recruiter_service.service;


import com.zidio.recruiter_service.dto.RecruiterRequest;
import com.zidio.recruiter_service.dto.RecruiterResponse;

import java.util.List;

public interface RecruiterService {
    RecruiterResponse create(RecruiterRequest request);
    RecruiterResponse update(Long id, RecruiterRequest request);
    void delete(Long id);
    RecruiterResponse getById(Long id);
    List<RecruiterResponse> getAll();
}