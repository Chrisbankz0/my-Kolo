package com.siliconnaija.mykolo.group.dto;

import com.siliconnaija.mykolo.group.entity.ContributionFrequency;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CreateGroupRequest {
    @NotBlank(message = "Group name is required")
    private String name;

    private String description;

    @NotNull(message = "Contribution amount is required")
    @Positive(message = "Amount must be positive")
    private BigDecimal contributionAmount;

    @NotNull(message = "Frequency is required")
    private ContributionFrequency contributionFrequency;
}
