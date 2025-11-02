package com.zidio.recruiter_service.dto;



import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RecruiterRequest {
    @NotBlank private String name;
    @Email private String email;
    @NotBlank private String phone;
    @NotBlank private String companyName;
    private String companyWebsite;
    private String designation;
}