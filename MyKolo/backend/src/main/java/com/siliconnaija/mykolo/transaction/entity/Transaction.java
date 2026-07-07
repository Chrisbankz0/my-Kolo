package com.siliconnaija.mykolo.transaction.entity;

import com.siliconnaija.mykolo.member.entity.GroupMember;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "transactions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "group_member_id", nullable = false)
    private GroupMember groupMember;

    @Column(name = "amount_expected", nullable = false)
    private BigDecimal amountExpected;

    @Column(name = "amount_received", nullable = false)
    private BigDecimal amountReceived;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus status;

    @Column(name = "reference", unique = true)
    private String reference;

    @Column(name = "virtual_account_number")
    private String virtualAccountNumber;

    @Column(name = "sender_name")
    private String senderName;

    @Column(name = "sender_bank")
    private String senderBank;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { createdAt = LocalDateTime.now(); }
}
