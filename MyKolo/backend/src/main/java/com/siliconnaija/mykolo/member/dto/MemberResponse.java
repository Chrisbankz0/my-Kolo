package com.siliconnaija.mykolo.member.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class MemberResponse {
    private UUID memberId;
    private String name;
    private String email;
    private String phone;
    private BigDecimal totalContributed;
    private BigDecimal outstandingBalance;
    private BigDecimal creditBalance;
    private String status;
    private String accountNumber;
    private String bankName;
}
