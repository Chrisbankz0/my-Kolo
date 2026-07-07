package com.siliconnaija.mykolo.group.service;

import com.siliconnaija.mykolo.auth.entity.User;
import com.siliconnaija.mykolo.group.dto.CreateGroupRequest;
import com.siliconnaija.mykolo.group.dto.GroupResponse;
import com.siliconnaija.mykolo.group.entity.SavingsGroup;
import com.siliconnaija.mykolo.group.repository.SavingsGroupRepository;
import com.siliconnaija.mykolo.member.repository.GroupMemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GroupService {

    private final SavingsGroupRepository groupRepository;
    private final GroupMemberRepository memberRepository;

    public GroupResponse createGroup(CreateGroupRequest request, User admin) {
        SavingsGroup group = SavingsGroup.builder()
                .name(request.getName())
                .description(request.getDescription())
                .contributionAmount(request.getContributionAmount())
                .contributionFrequency(request.getContributionFrequency())
                .admin(admin)
                .build();

        group = groupRepository.save(group);
        return toResponse(group);
    }

    public GroupResponse getGroup(UUID groupId) {
        SavingsGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));
        return toResponse(group);
    }

    public List<GroupResponse> getMyGroups(User admin) {
        return groupRepository.findByAdminId(admin.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    private GroupResponse toResponse(SavingsGroup group) {
        int memberCount = memberRepository.countByGroupId(group.getId());
        return GroupResponse.builder()
                .id(group.getId())
                .name(group.getName())
                .description(group.getDescription())
                .contributionAmount(group.getContributionAmount())
                .contributionFrequency(group.getContributionFrequency())
                .totalSavings(group.getTotalSavings())
                .status(group.getStatus())
                .adminName(group.getAdmin().getName())
                .createdAt(group.getCreatedAt())
                .memberCount(memberCount)
                .build();
    }
}
