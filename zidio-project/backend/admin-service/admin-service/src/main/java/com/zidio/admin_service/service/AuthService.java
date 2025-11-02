package com.zidio.admin_service.service;


import com.zidio.admin_service.dto.LoginRequest;
import com.zidio.admin_service.dto.LoginResponse;

public interface AuthService {
    LoginResponse login(LoginRequest request);
}
