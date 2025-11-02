package com.example.messaging_service.dto;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageEvent {
    private Long senderId;
    private Long receiverId;
    private String content;
}
