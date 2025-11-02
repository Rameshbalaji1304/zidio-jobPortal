package com.zidio.notification_service.kafka;

import com.fasterxml.jackson.databind.ObjectMapper;

import com.zidio.notification_service.dto.NotificationRequest;
import com.zidio.notification_service.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationListener {

    private final NotificationService notificationService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @KafkaListener(topics = "zidio-notifications", groupId = "notification-group")
    public void consume(String message) {
        try {
            log.info("🎧 Received Kafka message: {}", message);
            NotificationRequest request = objectMapper.readValue(message, NotificationRequest.class);
            notificationService.sendNotification(request);
        } catch (Exception e) {
            log.error("❌ Failed to process Kafka message: {}", e.getMessage());
        }
    }
}