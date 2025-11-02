package com.zidio.auth_service.dto;


import com.zidio.auth_service.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank private String name;
    @Email private String email;
    @NotBlank private String password;
    private Role role;
}