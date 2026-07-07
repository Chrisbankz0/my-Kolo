package com.siliconnaija.mykolo.transaction.dto;

import com.siliconnaija.mykolo.transaction.entity.PaymentStatus;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class TransactionResponse {
    private UUID id;
    private String memberName;
    private BigDecimal amountExpected;
    private BigDecimal amountReceived;
    private PaymentStatus status;
    private String reference;
    private String senderName;
    private String senderBank;
    private LocalDateTime createdAt;
}
