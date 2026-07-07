package com.siliconnaija.mykolo.virtualaccount.repository;

import com.siliconnaija.mykolo.virtualaccount.entity.VirtualAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface VirtualAccountRepository extends JpaRepository<VirtualAccount, UUID> {
    Optional<VirtualAccount> findByAccountNumber(String accountNumber);
    Optional<VirtualAccount> findByGroupMemberId(UUID groupMemberId);
}
