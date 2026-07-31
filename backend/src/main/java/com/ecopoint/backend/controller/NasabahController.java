package com.ecopoint.backend.controller;

import com.ecopoint.backend.dto.NasabahResponse;
import com.ecopoint.backend.dto.TransaksiResponse;
import com.ecopoint.backend.service.NasabahService;
import com.ecopoint.backend.service.TransaksiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/nasabah")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NasabahController {

    private final NasabahService nasabahService;
    private final TransaksiService transaksiService;

    @GetMapping("/dashboard/{id}")
    public ResponseEntity<NasabahResponse> getDashboard(@PathVariable Long id) {
        NasabahResponse response = nasabahService.getNasabahById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/transaksi/{nasabahId}")
    public ResponseEntity<List<TransaksiResponse>> getTransaksiHistory(@PathVariable Long nasabahId) {
        List<TransaksiResponse> history = transaksiService.getTransaksiByNasabahId(nasabahId);
        return ResponseEntity.ok(history);
    }
}
