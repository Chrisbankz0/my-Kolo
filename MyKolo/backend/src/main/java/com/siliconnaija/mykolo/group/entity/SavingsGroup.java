package com.siliconnaija.mykolo.group.entity;

import com.siliconnaija.mykolo.auth.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "savings_groups")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SavingsGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(name = "contribution_amount", nullable = false)
    private BigDecimal contributionAmount;

    @Enumerated(EnumType.STRING)
    @Column(name = "contribution_frequency", nullable = false)
    private ContributionFrequency contributionFrequency;

    @ManyToOne
    @JoinColumn(name = "admin_id", nullable = false)
    private User admin;

    @Column(name = "total_savings")
    @Builder.Default
    private BigDecimal totalSavings = BigDecimal.ZERO;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private GroupStatus status = GroupStatus.ACTIVE;

    @PrePersist
    public void prePersist() { createdAt = LocalDateTime.now(); }
}
