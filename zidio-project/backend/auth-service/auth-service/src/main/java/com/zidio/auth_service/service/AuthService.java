package com.zidio.auth_service.service;

import com.zidio.auth_service.dto.JwtResponse;
import com.zidio.auth_service.dto.LoginRequest;
import com.zidio.auth_service.dto.RegisterRequest;

public interface AuthService {
    JwtResponse register(RegisterRequest request);
    JwtResponse login(LoginRequest request);
}