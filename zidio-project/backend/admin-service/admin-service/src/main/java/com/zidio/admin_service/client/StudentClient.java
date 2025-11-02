package com.zidio.admin_service.client;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import java.util.Map;

@FeignClient(name = "student-service")
public interface StudentClient {

    @GetMapping("/api/students")
    List<Map<String, Object>> getAllStudents();
}
