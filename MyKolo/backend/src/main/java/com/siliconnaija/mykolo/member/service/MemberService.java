package com.siliconnaija.mykolo.member.service;

import com.siliconnaija.mykolo.auth.entity.Role;
import com.siliconnaija.mykolo.auth.entity.User;
import com.siliconnaija.mykolo.auth.repository.UserRepository;
import com.siliconnaija.mykolo.group.entity.SavingsGroup;
import com.siliconnaija.mykolo.group.repository.SavingsGroupRepository;
import com.siliconnaija.mykolo.member.dto.AddMemberRequest;
import com.siliconnaija.mykolo.member.dto.MemberResponse;
import com.siliconnaija.mykolo.member.entity.GroupMember;
import com.siliconnaija.mykolo.member.repository.GroupMemberRepository;
import com.siliconnaija.mykolo.virtualaccount.entity.VirtualAccount;
import com.siliconnaija.mykolo.virtualaccount.repository.VirtualAccountRepository;
import com.siliconnaija.mykolo.virtualaccount.service.VirtualAccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MemberService {

    private final GroupMemberRepository groupMemberRepository;
    private final SavingsGroupRepository groupRepository;
    private final UserRepository userRepository;
    private final VirtualAccountService virtualAccountService;
    private final VirtualAccountRepository virtualAccountRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public MemberResponse addMember(UUID groupId, AddMemberRequest request) {
        SavingsGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));

        // Find or create user
        User user = userRepository.findByEmail(request.getEmail())
                .orElseGet(() -> {
                    User newUser = User.builder()
                            .name(request.getEmail().split("@")[0]) // Temp name until they complete profile
                            .email(request.getEmail())
                            .phone("")
                            .password(passwordEncoder.encode(UUID.randomUUID().toString()))
                            .role(Role.MEMBER)
                            .build();
                    return userRepository.save(newUser);
                });

        if (groupMemberRepository.existsByGroupIdAndUserId(groupId, user.getId())) {
            throw new RuntimeException("User is already a member of this group");
        }

        GroupMember member = GroupMember.builder()
                .group(group)
                .user(user)
                .build();
        member = groupMemberRepository.save(member);

        // Auto-create virtual account for the new member
        virtualAccountService.createForMember(member.getId());

        return toResponse(member);
    }

    public List<MemberResponse> getGroupMembers(UUID groupId) {
        return groupMemberRepository.findByGroupId(groupId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    private MemberResponse toResponse(GroupMember member) {
        Optional<VirtualAccount> va = virtualAccountRepository.findByGroupMemberId(member.getId());
        return MemberResponse.builder()
                .memberId(member.getId())
                .name(member.getUser().getName())
                .email(member.getUser().getEmail())
                .phone(member.getUser().getPhone())
                .totalContributed(member.getTotalContributed())
                .outstandingBalance(member.getOutstandingBalance())
                .creditBalance(member.getCreditBalance())
                .status(member.getStatus().name())
                .accountNumber(va.map(VirtualAccount::getAccountNumber).orElse("Pending"))
                .bankName(va.map(VirtualAccount::getBankName).orElse("Nomba"))
                .build();
    }
}
