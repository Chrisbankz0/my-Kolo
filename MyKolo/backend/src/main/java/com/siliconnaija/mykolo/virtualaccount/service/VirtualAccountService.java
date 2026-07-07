package com.siliconnaija.mykolo.virtualaccount.service;

import com.siliconnaija.mykolo.member.entity.GroupMember;
import com.siliconnaija.mykolo.member.repository.GroupMemberRepository;
import com.siliconnaija.mykolo.virtualaccount.dto.NombaVirtualAccountResponse;
import com.siliconnaija.mykolo.virtualaccount.dto.VirtualAccountResponse;
import com.siliconnaija.mykolo.virtualaccount.entity.VirtualAccount;
import com.siliconnaija.mykolo.virtualaccount.repository.VirtualAccountRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class VirtualAccountService {

    private final VirtualAccountRepository virtualAccountRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final NombaApiClient nombaApiClient;

    /**
     * Called when a member joins a group.
     * Creates a Nomba Virtual Account and saves it to DB.
     */
    public VirtualAccountResponse createForMember(UUID groupMemberId) {
        GroupMember member = groupMemberRepository.findById(groupMemberId)
                .orElseThrow(() -> new RuntimeException("Group member not found"));

        // Check if VA already exists
        virtualAccountRepository.findByGroupMemberId(groupMemberId).ifPresent(va -> {
            throw new RuntimeException("Virtual account already exists for this member");
        });

        try {
            String memberName = member.getUser().getName();
            String reference = "MYKOLO-" + groupMemberId.toString().substring(0, 8).toUpperCase();

            NombaVirtualAccountResponse nombaResponse =
                    nombaApiClient.createVirtualAccount(memberName, reference);

            VirtualAccount va = VirtualAccount.builder()
                    .groupMember(member)
                    .accountNumber(nombaResponse.getAccountNumber())
                    .accountName(nombaResponse.getAccountName())
                    .bankName(nombaResponse.getBankName() != null ? nombaResponse.getBankName() : "Nomba")
                    .nombaAccountId(nombaResponse.getId())
                    .build();

            va = virtualAccountRepository.save(va);
            return toResponse(va);

        } catch (Exception e) {
            log.error("Failed to create virtual account for member {}: {}", groupMemberId, e.getMessage());
            throw new RuntimeException("Failed to create virtual account: " + e.getMessage());
        }
    }

    public VirtualAccountResponse getByMember(UUID groupMemberId) {
        VirtualAccount va = virtualAccountRepository.findByGroupMemberId(groupMemberId)
                .orElseThrow(() -> new RuntimeException("No virtual account found"));
        return toResponse(va);
    }

    private VirtualAccountResponse toResponse(VirtualAccount va) {
        return VirtualAccountResponse.builder()
                .id(va.getId())
                .accountNumber(va.getAccountNumber())
                .accountName(va.getAccountName())
                .bankName(va.getBankName())
                .memberName(va.getGroupMember().getUser().getName())
                .groupName(va.getGroupMember().getGroup().getName())
                .build();
    }
}
