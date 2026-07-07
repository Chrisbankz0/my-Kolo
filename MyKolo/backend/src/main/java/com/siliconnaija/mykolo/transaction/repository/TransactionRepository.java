package com.siliconnaija.mykolo.transaction.repository;

import com.siliconnaija.mykolo.transaction.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TransactionRepository extends JpaRepository<Transaction, UUID> {
    List<Transaction> findByGroupMemberId(UUID groupMemberId);
    List<Transaction> findByGroupMemberGroupId(UUID groupId);
    Optional<Transaction> findByReference(String reference);
    boolean existsByReference(String reference);
}
