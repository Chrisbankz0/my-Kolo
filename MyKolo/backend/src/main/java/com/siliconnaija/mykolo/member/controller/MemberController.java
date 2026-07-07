package com.siliconnaija.mykolo.member.controller;

import com.siliconnaija.mykolo.common.ApiResponse;
import com.siliconnaija.mykolo.member.dto.AddMemberRequest;
import com.siliconnaija.mykolo.member.dto.MemberResponse;
import com.siliconnaija.mykolo.member.service.MemberService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/groups/{groupId}/members")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MemberController {

    private final MemberService memberService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MemberResponse>> addMember(
            @PathVariable UUID groupId,
            @Valid @RequestBody AddMemberRequest request) {
        MemberResponse response = memberService.addMember(groupId, request);
        return ResponseEntity.ok(ApiResponse.success("Member added and virtual account created", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<MemberResponse>>> getMembers(@PathVariable UUID groupId) {
        return ResponseEntity.ok(ApiResponse.success("Members fetched", memberService.getGroupMembers(groupId)));
    }
}
