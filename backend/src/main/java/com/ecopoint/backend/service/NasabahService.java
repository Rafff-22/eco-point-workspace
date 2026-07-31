package com.ecopoint.backend.service;

import com.ecopoint.backend.dto.NasabahResponse;
import com.ecopoint.backend.dto.RegisterNasabahRequest;
import com.ecopoint.backend.model.entity.Nasabah;
import com.ecopoint.backend.model.entity.Role;
import com.ecopoint.backend.model.entity.User;
import com.ecopoint.backend.repository.NasabahRepository;
import com.ecopoint.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NasabahService {

    private final NasabahRepository nasabahRepository;
    private final UserRepository userRepository;

    @Transactional
    public NasabahResponse registerNasabah(RegisterNasabahRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new IllegalArgumentException("Username sudah terdaftar: " + request.getUsername());
        }

        User user = User.builder()
                .username(request.getUsername())
                .passwordHash(request.getPassword()) // plain/hash for MVP
                .role(Role.NASABAH)
                .build();

        Nasabah nasabah = Nasabah.builder()
                .user(user)
                .namaLengkap(request.getNamaLengkap())
                .totalPoin(0)
                .build();

        Nasabah savedNasabah = nasabahRepository.save(nasabah);

        return mapToResponse(savedNasabah);
    }

    @Transactional(readOnly = true)
    public List<NasabahResponse> getAllNasabah() {
        return nasabahRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public NasabahResponse getNasabahByUserId(Long userId) {
        Nasabah nasabah = nasabahRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Nasabah dengan user ID " + userId + " tidak ditemukan"));
        return mapToResponse(nasabah);
    }

    @Transactional(readOnly = true)
    public NasabahResponse getNasabahById(Long nasabahId) {
        Nasabah nasabah = nasabahRepository.findById(nasabahId)
                .orElseThrow(() -> new RuntimeException("Nasabah dengan ID " + nasabahId + " tidak ditemukan"));
        return mapToResponse(nasabah);
    }

    private NasabahResponse mapToResponse(Nasabah nasabah) {
        return NasabahResponse.builder()
                .id(nasabah.getId())
                .userId(nasabah.getUser().getId())
                .username(nasabah.getUser().getUsername())
                .namaLengkap(nasabah.getNamaLengkap())
                .totalPoin(nasabah.getTotalPoin())
                .build();
    }
}
