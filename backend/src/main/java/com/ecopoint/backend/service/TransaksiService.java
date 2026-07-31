package com.ecopoint.backend.service;

import com.ecopoint.backend.dto.TransaksiRequest;
import com.ecopoint.backend.dto.TransaksiResponse;
import com.ecopoint.backend.model.entity.Nasabah;
import com.ecopoint.backend.model.entity.Transaksi;
import com.ecopoint.backend.model.trash.KategoriSampah;
import com.ecopoint.backend.model.trash.TrashCategoryFactory;
import com.ecopoint.backend.repository.NasabahRepository;
import com.ecopoint.backend.repository.TransaksiRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransaksiService {

    private final TransaksiRepository transaksiRepository;
    private final NasabahRepository nasabahRepository;

    @Transactional
    public TransaksiResponse recordTransaksi(TransaksiRequest request) {
        Nasabah nasabah = nasabahRepository.findById(request.getNasabahId())
                .orElseThrow(() -> new RuntimeException("Nasabah dengan ID " + request.getNasabahId() + " tidak ditemukan"));

        // Polymorphic point calculation using factory and abstract class
        KategoriSampah kategori = TrashCategoryFactory.getCategory(request.getJenisSampah());
        int poinDidapat = kategori.calculatePoint(request.getBeratKg());

        // Create transaction
        Transaksi transaksi = Transaksi.builder()
                .nasabah(nasabah)
                .jenisSampah(request.getJenisSampah().toUpperCase())
                .beratKg(request.getBeratKg())
                .poinDidapat(poinDidapat)
                .build();

        Transaksi savedTransaksi = transaksiRepository.save(transaksi);

        // Update nasabah total points
        nasabah.setTotalPoin(nasabah.getTotalPoin() + poinDidapat);
        nasabahRepository.save(nasabah);

        return mapToResponse(savedTransaksi);
    }

    @Transactional(readOnly = true)
    public List<TransaksiResponse> getTransaksiByNasabahId(Long nasabahId) {
        // Verify nasabah exists
        if (!nasabahRepository.existsById(nasabahId)) {
            throw new RuntimeException("Nasabah dengan ID " + nasabahId + " tidak ditemukan");
        }

        return transaksiRepository.findByNasabahId(nasabahId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private TransaksiResponse mapToResponse(Transaksi transaksi) {
        return TransaksiResponse.builder()
                .id(transaksi.getId())
                .nasabahId(transaksi.getNasabah().getId())
                .namaNasabah(transaksi.getNasabah().getNamaLengkap())
                .jenisSampah(transaksi.getJenisSampah())
                .beratKg(transaksi.getBeratKg())
                .poinDidapat(transaksi.getPoinDidapat())
                .createdAt(transaksi.getCreatedAt())
                .build();
    }
}
