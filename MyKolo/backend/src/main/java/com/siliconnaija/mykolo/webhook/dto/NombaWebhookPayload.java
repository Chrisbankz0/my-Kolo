package com.siliconnaija.mykolo.webhook.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.math.BigDecimal;

/**
 * Represents the payload Nomba sends to your webhook URL when a payment is received.
 * Field names here are guesses based on common payment APIs - adjust to match
 * the actual Nomba webhook docs once you've reviewed them.
 */
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class NombaWebhookPayload {

    @JsonProperty("event")
    private String event; // e.g. "payment.received"

    @JsonProperty("data")
    private PaymentData data;

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class PaymentData {

        @JsonProperty("amount")
        private BigDecimal amount;

        @JsonProperty("accountNumber")
        private String accountNumber; // The virtual account that received money

        @JsonProperty("reference")
        private String reference;

        @JsonProperty("senderName")
        private String senderName;

        @JsonProperty("senderBank")
        private String senderBank;

        @JsonProperty("narration")
        private String narration;

        @JsonProperty("transactionDate")
        private String transactionDate;
    }
}
