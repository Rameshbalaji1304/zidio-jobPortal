package com.example.messaging_service.service;


import com.example.messaging_service.dto.MessageRequest;
import com.example.messaging_service.entity.Message;

import java.util.List;

public interface MessageService {

    Message sendMessage(MessageRequest request);

    List<Message> getChat(Long senderId, Long receiverId);

    List<Message> getUserConversations(Long userId);
}
