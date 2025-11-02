package com.example.messaging_service.service;


import com.example.messaging_service.dto.MessageEvent;
import com.example.messaging_service.dto.MessageRequest;
import com.example.messaging_service.entity.Message;
import com.example.messaging_service.kafka.MessageEventProducer;
import com.example.messaging_service.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final MessageEventProducer eventProducer;

    @Override
    public Message sendMessage(MessageRequest request) {
        Message message = Message.builder()
                .senderId(request.getSenderId())
                .receiverId(request.getReceiverId())
                .content(request.getContent())
                .sentAt(LocalDateTime.now())
                .build();

        Message saved = messageRepository.save(message);

        // Publish to Kafka topic for notifications
        MessageEvent event = MessageEvent.builder()
                .senderId(saved.getSenderId())
                .receiverId(saved.getReceiverId())
                .content(saved.getContent())
                .build();

        eventProducer.sendMessage(event);

        return saved;
    }

    @Override
    public List<Message> getChat(Long senderId, Long receiverId) {
        return messageRepository.findBySenderIdAndReceiverIdOrderBySentAtAsc(senderId, receiverId);
    }

    @Override
    public List<Message> getUserConversations(Long userId) {
        return messageRepository.findBySenderIdOrReceiverIdOrderBySentAtDesc(userId, userId);
    }
}