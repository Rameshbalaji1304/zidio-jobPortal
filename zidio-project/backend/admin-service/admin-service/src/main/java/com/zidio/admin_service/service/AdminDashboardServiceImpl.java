package com.zidio.admin_service.service;



import com.zidio.admin_service.client.ApplicationClient;
import com.zidio.admin_service.client.JobClient;
import com.zidio.admin_service.client.RecruiterClient;
import com.zidio.admin_service.client.StudentClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminDashboardServiceImpl implements AdminDashboardService {

    private final StudentClient studentClient;
    private final RecruiterClient recruiterClient;
    private final JobClient jobClient;
    private final ApplicationClient applicationClient;

    @Override
    public Map<String, Object> getDashboardData() {
        Map<String, Object> dashboard = new HashMap<>();

        dashboard.put("totalStudents", studentClient.getAllStudents().size());
        dashboard.put("totalRecruiters", recruiterClient.getAllRecruiters().size());
        dashboard.put("totalJobs", jobClient.getAllJobs().size());
        dashboard.put("totalApplications", applicationClient.getAllApplications().size());

        return dashboard;
    }
}
