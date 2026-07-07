package com.siliconnaija.mykolo.group.repository;

import com.siliconnaija.mykolo.group.entity.SavingsGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface SavingsGroupRepository extends JpaRepository<SavingsGroup, UUID> {
    List<SavingsGroup> findByAdminId(UUID adminId);
}
