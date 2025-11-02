package com.example.application_service.event;




import com.example.application_service.entity.Application;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ApplicationEventProducer {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendApplicationEvent(Application application) {
        kafkaTemplate.send("application-topic", application);
    }
}