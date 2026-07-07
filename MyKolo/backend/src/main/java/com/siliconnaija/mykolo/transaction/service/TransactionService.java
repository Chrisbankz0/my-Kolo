package com.siliconnaija.mykolo.transaction.service;

import com.siliconnaija.mykolo.transaction.dto.TransactionResponse;
import com.siliconnaija.mykolo.transaction.entity.Transaction;
import com.siliconnaija.mykolo.transaction.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public List<TransactionResponse> getGroupTransactions(UUID groupId) {
        return transactionRepository.findByGroupMemberGroupId(groupId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<TransactionResponse> getMemberTransactions(UUID groupMemberId) {
        return transactionRepository.findByGroupMemberId(groupMemberId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    private TransactionResponse toResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .memberName(t.getGroupMember().getUser().getName())
                .amountExpected(t.getAmountExpected())
                .amountReceived(t.getAmountReceived())
                .status(t.getStatus())
                .reference(t.getReference())
                .senderName(t.getSenderName())
                .senderBank(t.getSenderBank())
                .createdAt(t.getCreatedAt())
                .build();
    }
}
