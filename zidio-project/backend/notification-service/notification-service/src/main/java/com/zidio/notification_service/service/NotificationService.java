package com.zidio.notification_service.service;

import com.zidio.notification_service.dto.NotificationRequest;
import com.zidio.notification_service.entity.Notification;
import com.zidio.notification_service.repository.NotificationRepository;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;

import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.messaging.MessagingException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository repository;
    private final JavaMailSender mailSender;

    public Notification sendNotification(NotificationRequest request) throws MessagingException, jakarta.mail.MessagingException {

        Notification notification = Notification.builder()
                .title(request.getTitle())
                .message(request.getMessage())
                .recipientEmail(request.getRecipientEmail())
                .timestamp(LocalDateTime.now())
                .build();
        repository.save(notification);


        sendEmail(request);

        return notification;
    }

    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    private void sendEmail(NotificationRequest request) throws MessagingException, jakarta.mail.MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(request.getRecipientEmail());
        helper.setSubject(request.getTitle());
        helper.setText(request.getMessage(), true);

        mailSender.send(message);
    }
}