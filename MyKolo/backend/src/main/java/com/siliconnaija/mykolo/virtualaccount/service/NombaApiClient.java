package com.siliconnaija.mykolo.virtualaccount.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.siliconnaija.mykolo.virtualaccount.dto.NombaTokenResponse;
import com.siliconnaija.mykolo.virtualaccount.dto.NombaVirtualAccountResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

@Service
@Slf4j
public class NombaApiClient {

    @Value("${nomba.api.base-url}")
    private String baseUrl;

    @Value("${nomba.api.test.client-id}")
    private String clientId;

    @Value("${nomba.api.test.private-key}")
    private String privateKey;

    @Value("${nomba.api.account-id}")
    private String accountId;

    @Value("${nomba.api.sub-account-id}")
    private String subAccountId;

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Step 1: Get access token from Nomba
     */
    public String getAccessToken() throws Exception {
        Map<String, String> body = Map.of(
                "client_id", clientId,
                "client_secret", privateKey,
                "grant_type", "client_credentials"
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(baseUrl + "/auth/token"))
                .header("Content-Type", "application/json")
                .header("accountId", accountId)
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        log.info("Token response status: {}", response.statusCode());

        NombaTokenResponse tokenResponse = objectMapper.readValue(response.body(), NombaTokenResponse.class);
        return tokenResponse.getAccessToken();
    }

    /**
     * Step 2: Create a virtual account for a member
     */
    public NombaVirtualAccountResponse createVirtualAccount(String memberName, String reference) throws Exception {
        String token = getAccessToken();

        Map<String, String> body = Map.of(
                "accountName", memberName,
                "accountReference", reference,
                "subAccountId", subAccountId
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(baseUrl + "/accounts/virtual"))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + token)
                .header("accountId", accountId)
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        log.info("Virtual account creation response: {}", response.body());

        // Parse the response - adjust based on actual Nomba API response shape
        var root = objectMapper.readTree(response.body());
        var data = root.path("data");

        NombaVirtualAccountResponse vaResponse = new NombaVirtualAccountResponse();
        vaResponse.setAccountNumber(data.path("accountNumber").asText());
        vaResponse.setAccountName(data.path("accountName").asText());
        vaResponse.setBankName(data.path("bankName").asText("Nomba"));
        vaResponse.setId(data.path("id").asText());

        return vaResponse;
    }
}
