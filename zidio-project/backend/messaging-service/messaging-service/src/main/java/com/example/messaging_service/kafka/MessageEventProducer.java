package com.example.messaging_service.kafka;



import com.example.messaging_service.dto.MessageEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class MessageEventProducer {

    private final KafkaTemplate<String, MessageEvent> kafkaTemplate;

    public void sendMessage(MessageEvent event) {
        log.info("📤 Sending message event to Kafka: {}", event);
        kafkaTemplate.send("message-topic", event);
    }
}