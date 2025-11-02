package com.zidio.student_service.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class StudentRequest {
    @NotBlank private String name;
    @Email private String email;
    @NotBlank private String phone;
    private String education;
    private String skills;
    private String resumeUrl;
}
