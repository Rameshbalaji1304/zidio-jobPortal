package com.zidio.notification_service.dto;



import lombok.*;
import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class NotificationResponse {
    private Long id;
    private Long userId;
    private String title;
    private String message;
    private String channel;
    private String status;
    private Instant createdAt;
    private Instant readAt;
}