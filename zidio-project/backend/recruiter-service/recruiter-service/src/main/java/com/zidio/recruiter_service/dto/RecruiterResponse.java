package com.zidio.recruiter_service.dto;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RecruiterResponse {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String companyName;
    private String companyWebsite;
    private String designation;
}
