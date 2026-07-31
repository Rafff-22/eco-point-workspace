package com.ecopoint.backend.controller;

import com.ecopoint.backend.dto.NasabahResponse;
import com.ecopoint.backend.dto.RegisterNasabahRequest;
import com.ecopoint.backend.dto.TransaksiRequest;
import com.ecopoint.backend.dto.TransaksiResponse;
import com.ecopoint.backend.service.NasabahService;
import com.ecopoint.backend.service.TransaksiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AdminController {

    private final NasabahService nasabahService;
    private final TransaksiService transaksiService;

    @PostMapping("/nasabah")
    public ResponseEntity<NasabahResponse> registerNasabah(@RequestBody RegisterNasabahRequest request) {
        NasabahResponse response = nasabahService.registerNasabah(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/nasabah")
    public ResponseEntity<List<NasabahResponse>> getAllNasabah() {
        List<NasabahResponse> list = nasabahService.getAllNasabah();
        return ResponseEntity.ok(list);
    }

    @PostMapping("/transaksi")
    public ResponseEntity<TransaksiResponse> recordTransaksi(@RequestBody TransaksiRequest request) {
        TransaksiResponse response = transaksiService.recordTransaksi(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}
