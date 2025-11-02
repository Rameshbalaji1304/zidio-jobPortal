package com.zidio.job_service.service;

import com.fasterxml.jackson.databind.ObjectMapper;

import com.zidio.job_service.dto.NotificationRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class JobEventProducer {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public void sendJobNotification(String title, String message, String recipientEmail) {
        try {
            NotificationRequest request = NotificationRequest.builder()
                    .title(title)
                    .message(message)
                    .recipientEmail(recipientEmail)
                    .build();

            String jsonMessage = objectMapper.writeValueAsString(request);
            kafkaTemplate.send("zidio-notifications", jsonMessage);

            log.info("✅ Sent notification event to Kafka: {}", jsonMessage);
        } catch (Exception e) {
            log.error("❌ Failed to send Kafka message: {}", e.getMessage());
        }
    }
}