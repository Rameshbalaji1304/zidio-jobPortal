package com.zidio.notification_service.controller;

import com.zidio.notification_service.dto.NotificationRequest;
import com.zidio.notification_service.entity.Notification;
import com.zidio.notification_service.service.NotificationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.MessagingException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    private final NotificationService service;

    @PostMapping("/send")
    public ResponseEntity<Notification> sendNotification(
            @Valid @RequestBody NotificationRequest request) throws MessagingException {
        return ResponseEntity.ok(service.sendNotification(request));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Notification>> getAllNotifications() {
        return ResponseEntity.ok(service.getAllNotifications());
    }
}