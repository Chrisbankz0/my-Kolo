package com.siliconnaija.mykolo.virtualaccount.entity;

import com.siliconnaija.mykolo.member.entity.GroupMember;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "virtual_accounts")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VirtualAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne
    @JoinColumn(name = "group_member_id", nullable = false, unique = true)
    private GroupMember groupMember;

    @Column(name = "account_number", unique = true, nullable = false)
    private String accountNumber;

    @Column(name = "account_name", nullable = false)
    private String accountName;

    @Column(name = "bank_name")
    @Builder.Default
    private String bankName = "Nomba";

    @Column(name = "nomba_account_id")
    private String nombaAccountId;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { createdAt = LocalDateTime.now(); }
}
