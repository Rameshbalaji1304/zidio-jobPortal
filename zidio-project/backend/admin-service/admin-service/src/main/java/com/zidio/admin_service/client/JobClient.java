package com.zidio.admin_service.client;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import java.util.Map;

@FeignClient(name = "job-service")
public interface JobClient {

    @GetMapping("/api/jobs")
    List<Map<String, Object>> getAllJobs();
}