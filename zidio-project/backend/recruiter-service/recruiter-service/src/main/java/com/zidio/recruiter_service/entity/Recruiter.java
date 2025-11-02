package com.zidio.recruiter_service.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "recruiters")
public class Recruiter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank private String name;
    @Email @Column(unique = true) private String email;
    @NotBlank private String phone;
    @NotBlank private String companyName;
    private String companyWebsite;
    private String designation;
}