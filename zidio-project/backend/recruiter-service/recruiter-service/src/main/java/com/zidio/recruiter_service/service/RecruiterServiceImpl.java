package com.zidio.recruiter_service.service;


import com.zidio.recruiter_service.dto.RecruiterRequest;
import com.zidio.recruiter_service.dto.RecruiterResponse;
import com.zidio.recruiter_service.entity.Recruiter;
import com.zidio.recruiter_service.repository.RecruiterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecruiterServiceImpl implements RecruiterService {

    private final RecruiterRepository repo;

    private RecruiterResponse map(Recruiter r) {
        return RecruiterResponse.builder()
                .id(r.getId())
                .name(r.getName())
                .email(r.getEmail())
                .phone(r.getPhone())
                .companyName(r.getCompanyName())
                .companyWebsite(r.getCompanyWebsite())
                .designation(r.getDesignation())
                .build();
    }

    @Override
    public RecruiterResponse create(RecruiterRequest req) {
        Recruiter r = Recruiter.builder()
                .name(req.getName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .companyName(req.getCompanyName())
                .companyWebsite(req.getCompanyWebsite())
                .designation(req.getDesignation())
                .build();
        return map(repo.save(r));
    }

    @Override
    public RecruiterResponse update(Long id, RecruiterRequest req) {
        Recruiter r = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recruiter not found"));
        r.setName(req.getName());
        r.setEmail(req.getEmail());
        r.setPhone(req.getPhone());
        r.setCompanyName(req.getCompanyName());
        r.setCompanyWebsite(req.getCompanyWebsite());
        r.setDesignation(req.getDesignation());
        return map(repo.save(r));
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }

    @Override
    public RecruiterResponse getById(Long id) {
        return repo.findById(id).map(this::map)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recruiter not found"));
    }

    @Override
    public List<RecruiterResponse> getAll() {
        return repo.findAll().stream().map(this::map).collect(Collectors.toList());
    }
}