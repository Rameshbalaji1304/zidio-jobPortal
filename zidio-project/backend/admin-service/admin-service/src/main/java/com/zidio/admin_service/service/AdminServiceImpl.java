package com.zidio.admin_service.service;



import com.zidio.admin_service.dto.AdminRequest;
import com.zidio.admin_service.dto.AdminResponse;
import com.zidio.admin_service.entity.Admin;
import com.zidio.admin_service.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final AdminRepository adminRepository;

    @Override
    public AdminResponse createAdmin(AdminRequest request) {
        Admin admin = Admin.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role("ADMIN")
                .build();

        adminRepository.save(admin);

        return mapToResponse(admin);
    }

    @Override
    public List<AdminResponse> getAllAdmins() {
        return adminRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AdminResponse getAdminById(Long id) {
        return adminRepository.findById(id)
                .map(this::mapToResponse)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
    }

    @Override
    public void deleteAdmin(Long id) {
        adminRepository.deleteById(id);
    }

    private AdminResponse mapToResponse(Admin admin) {
        return AdminResponse.builder()
                .id(admin.getId())
                .name(admin.getName())
                .email(admin.getEmail())
                .role(admin.getRole())
                .build();
    }
}