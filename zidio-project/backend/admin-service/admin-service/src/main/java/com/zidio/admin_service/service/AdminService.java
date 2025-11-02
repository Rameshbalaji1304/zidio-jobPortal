package com.zidio.admin_service.service;

import com.zidio.admin_service.dto.AdminRequest;
import com.zidio.admin_service.dto.AdminResponse;

import java.util.List;

public interface AdminService {
    AdminResponse createAdmin(AdminRequest request);
    List<AdminResponse> getAllAdmins();
    AdminResponse getAdminById(Long id);
    void deleteAdmin(Long id);
}