package com.zidio.admin_service.dto;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AdminResponse {
    private Long id;
    private String name;
    private String email;
    private String role;
}
