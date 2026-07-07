package com.siliconnaija.mykolo.webhook.service;

import com.siliconnaija.mykolo.group.entity.SavingsGroup;
import com.siliconnaija.mykolo.group.repository.SavingsGroupRepository;
import com.siliconnaija.mykolo.member.entity.GroupMember;
import com.siliconnaija.mykolo.transaction.entity.PaymentStatus;
import com.siliconnaija.mykolo.transaction.entity.Transaction;
import com.siliconnaija.mykolo.transaction.repository.TransactionRepository;
import com.siliconnaija.mykolo.virtualaccount.entity.VirtualAccount;
import com.siliconnaija.mykolo.virtualaccount.repository.VirtualAccountRepository;
import com.siliconnaija.mykolo.webhook.dto.NombaWebhookPayload;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
@Slf4j
public class WebhookService {

    private final VirtualAccountRepository virtualAccountRepository;
    private final TransactionRepository transactionRepository;
    private final SavingsGroupRepository groupRepository;

    /**
     * This is the core MyKolo business logic.
     * Called asynchronously so we return 200 to Nomba immediately.
     */
    @Async
    @Transactional
    public void processPaymentEvent(NombaWebhookPayload payload) {
        try {
            if (!"payment.received".equals(payload.getEvent())) {
                log.info("Ignoring event type: {}", payload.getEvent());
                return;
            }

            NombaWebhookPayload.PaymentData data = payload.getData();
            String reference = data.getReference();

            // Idempotency check - don't process same payment twice
            if (transactionRepository.existsByReference(reference)) {
                log.warn("Duplicate webhook received for reference: {}", reference);
                return;
            }

            // 1. Find the virtual account that received the payment
            VirtualAccount va = virtualAccountRepository.findByAccountNumber(data.getAccountNumber())
                    .orElseThrow(() -> new RuntimeException(
                            "No virtual account found for: " + data.getAccountNumber()));

            GroupMember member = va.getGroupMember();
            SavingsGroup group = member.getGroup();

            BigDecimal amountReceived = data.getAmount();
            BigDecimal amountExpected = group.getContributionAmount();

            // 2. Reconcile the payment
            PaymentStatus status = reconcile(amountReceived, amountExpected);
            log.info("Payment reconciled - Member: {}, Expected: {}, Received: {}, Status: {}",
                    member.getUser().getName(), amountExpected, amountReceived, status);

            // 3. Save the transaction
            Transaction transaction = Transaction.builder()
                    .groupMember(member)
                    .amountExpected(amountExpected)
                    .amountReceived(amountReceived)
                    .status(status)
                    .reference(reference)
                    .virtualAccountNumber(data.getAccountNumber())
                    .senderName(data.getSenderName())
                    .senderBank(data.getSenderBank())
                    .build();

            transactionRepository.save(transaction);

            // 4. Update member balances
            updateMemberBalance(member, amountReceived, amountExpected, status);

            // 5. Update group total savings
            group.setTotalSavings(group.getTotalSavings().add(amountReceived));
            groupRepository.save(group);

            log.info("Payment processed successfully for member: {}", member.getUser().getName());

            // TODO: Send notification to member and admin
            // notificationService.notifyPaymentReceived(member, transaction);

        } catch (Exception e) {
            log.error("Error processing webhook payment: {}", e.getMessage(), e);
        }
    }

    /**
     * Core reconciliation logic:
     * PAID = exact amount
     * PARTIAL = less than expected
     * OVERPAYMENT = more than expected
     */
    private PaymentStatus reconcile(BigDecimal received, BigDecimal expected) {
        int comparison = received.compareTo(expected);
        if (comparison == 0) return PaymentStatus.PAID;
        if (comparison < 0) return PaymentStatus.PARTIAL;
        return PaymentStatus.OVERPAYMENT;
    }

    private void updateMemberBalance(GroupMember member, BigDecimal received,
                                      BigDecimal expected, PaymentStatus status) {
        switch (status) {
            case PAID -> {
                member.setTotalContributed(member.getTotalContributed().add(received));
                member.setOutstandingBalance(BigDecimal.ZERO);
            }
            case PARTIAL -> {
                member.setTotalContributed(member.getTotalContributed().add(received));
                BigDecimal outstanding = expected.subtract(received);
                member.setOutstandingBalance(member.getOutstandingBalance().add(outstanding));
            }
            case OVERPAYMENT -> {
                member.setTotalContributed(member.getTotalContributed().add(expected));
                BigDecimal credit = received.subtract(expected);
                member.setCreditBalance(member.getCreditBalance().add(credit));
            }
        }
    }
}
