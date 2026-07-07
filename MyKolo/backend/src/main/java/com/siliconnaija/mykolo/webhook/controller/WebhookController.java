package com.siliconnaija.mykolo.webhook.controller;

import com.siliconnaija.mykolo.webhook.dto.NombaWebhookPayload;
import com.siliconnaija.mykolo.webhook.service.WebhookService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/webhooks")
@RequiredArgsConstructor
@Slf4j
public class WebhookController {

    private final WebhookService webhookService;

    /**
     * Nomba will POST to this endpoint every time a payment hits a virtual account.
     * CRITICAL: Return 200 immediately, then process async.
     * If you take too long, Nomba will retry and you'll get duplicate events.
     */
    @PostMapping("/nomba")
    public ResponseEntity<Map<String, String>> handleNombaWebhook(
            @RequestBody NombaWebhookPayload payload,
            @RequestHeader(value = "X-Nomba-Signature", required = false) String signature) {

        log.info("Webhook received - Event: {}", payload.getEvent());

        // TODO: Verify signature from Nomba before processing
        // if (!isValidSignature(payload, signature)) return ResponseEntity.status(401).build();

        // Fire and forget - return 200 immediately
        webhookService.processPaymentEvent(payload);

        return ResponseEntity.ok(Map.of("status", "received"));
    }
}
