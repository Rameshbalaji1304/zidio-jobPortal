package com.zidio.admin_service.service;


import com.zidio.admin_service.config.JwtUtil;
import com.zidio.admin_service.dto.LoginRequest;
import com.zidio.admin_service.dto.LoginResponse;
import com.zidio.admin_service.entity.Admin;
import com.zidio.admin_service.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public LoginResponse login(LoginRequest request) {
        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtUtil.generateToken(admin.getEmail());
        return new LoginResponse(token, admin.getName(), admin.getEmail());
    }
}