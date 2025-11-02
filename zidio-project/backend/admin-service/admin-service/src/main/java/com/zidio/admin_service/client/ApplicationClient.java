package com.zidio.admin_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import java.util.Map;

@FeignClient(name = "application-service")
public interface ApplicationClient {

    @GetMapping("/api/applications")
    List<Map<String, Object>> getAllApplications();
}
