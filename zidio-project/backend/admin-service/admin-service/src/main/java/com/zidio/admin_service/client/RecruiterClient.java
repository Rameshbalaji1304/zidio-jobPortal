package com.zidio.admin_service.client;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import java.util.Map;

@FeignClient(name = "recruiter-service")
public interface RecruiterClient {

    @GetMapping("/api/recruiters")
    List<Map<String, Object>> getAllRecruiters();
}
