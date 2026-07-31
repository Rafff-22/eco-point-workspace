package com.ecopoint.backend.repository;

import com.ecopoint.backend.model.entity.Nasabah;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface NasabahRepository extends JpaRepository<Nasabah, Long> {
    Optional<Nasabah> findByUserId(Long userId);
}
