package com.zidio.student_service.dto;


import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class StudentResponse {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String education;
    private String skills;
    private String resumeUrl;
}