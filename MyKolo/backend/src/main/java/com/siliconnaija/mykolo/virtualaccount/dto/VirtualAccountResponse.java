package com.siliconnaija.mykolo.virtualaccount.dto;

import lombok.Builder;
import lombok.Data;
import java.util.UUID;

@Data
@Builder
public class VirtualAccountResponse {
    private UUID id;
    private String accountNumber;
    private String accountName;
    private String bankName;
    private String memberName;
    private String groupName;
}
