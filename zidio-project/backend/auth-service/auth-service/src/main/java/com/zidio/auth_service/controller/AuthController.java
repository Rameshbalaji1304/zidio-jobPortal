package com.zidio.auth_service.controller;

import com.zidio.auth_service.dto.JwtResponse;
import com.zidio.auth_service.dto.LoginRequest;
import com.zidio.auth_service.dto.RegisterRequest;
import com.zidio.auth_service.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public JwtResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public JwtResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}