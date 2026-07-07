package com.siliconnaija.mykolo.transaction.controller;

import com.siliconnaija.mykolo.common.ApiResponse;
import com.siliconnaija.mykolo.transaction.dto.TransactionResponse;
import com.siliconnaija.mykolo.transaction.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping("/groups/{groupId}/transactions")
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getGroupTransactions(
            @PathVariable UUID groupId) {
        return ResponseEntity.ok(ApiResponse.success("Transactions fetched",
                transactionService.getGroupTransactions(groupId)));
    }

    @GetMapping("/members/{memberId}/transactions")
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getMemberTransactions(
            @PathVariable UUID memberId) {
        return ResponseEntity.ok(ApiResponse.success("Transactions fetched",
                transactionService.getMemberTransactions(memberId)));
    }
}
