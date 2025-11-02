package com.zidio.job_service.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "jobs")
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank private String title;
    @NotBlank private String description;
    @NotBlank private String location;
    @NotBlank private String companyName;
    @Positive private Double salary;
    @NotBlank private String jobType; // e.g., Full-time, Internship
}