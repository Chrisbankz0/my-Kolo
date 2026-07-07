package com.siliconnaija.mykolo.group.dto;

import com.siliconnaija.mykolo.group.entity.ContributionFrequency;
import com.siliconnaija.mykolo.group.entity.GroupStatus;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class GroupResponse {
    private UUID id;
    private String name;
    private String description;
    private BigDecimal contributionAmount;
    private ContributionFrequency contributionFrequency;
    private BigDecimal totalSavings;
    private GroupStatus status;
    private String adminName;
    private LocalDateTime createdAt;
    private int memberCount;
}
