package com.siliconnaija.mykolo.virtualaccount.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class NombaVirtualAccountResponse {

    @JsonProperty("accountNumber")
    private String accountNumber;

    @JsonProperty("accountName")
    private String accountName;

    @JsonProperty("bankName")
    private String bankName;

    @JsonProperty("id")
    private String id;
}
