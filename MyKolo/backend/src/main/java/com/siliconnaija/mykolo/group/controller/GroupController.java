package com.siliconnaija.mykolo.group.controller;

import com.siliconnaija.mykolo.auth.entity.User;
import com.siliconnaija.mykolo.common.ApiResponse;
import com.siliconnaija.mykolo.group.dto.CreateGroupRequest;
import com.siliconnaija.mykolo.group.dto.GroupResponse;
import com.siliconnaija.mykolo.group.service.GroupService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/groups")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class GroupController {

    private final GroupService groupService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<GroupResponse>> createGroup(
            @Valid @RequestBody CreateGroupRequest request,
            @AuthenticationPrincipal User currentUser) {
        GroupResponse response = groupService.createGroup(request, currentUser);
        return ResponseEntity.ok(ApiResponse.success("Group created", response));
    }

    @GetMapping("/{groupId}")
    public ResponseEntity<ApiResponse<GroupResponse>> getGroup(@PathVariable UUID groupId) {
        return ResponseEntity.ok(ApiResponse.success("Group fetched", groupService.getGroup(groupId)));
    }

    @GetMapping("/my-groups")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<GroupResponse>>> getMyGroups(
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(ApiResponse.success("Groups fetched", groupService.getMyGroups(currentUser)));
    }
}
