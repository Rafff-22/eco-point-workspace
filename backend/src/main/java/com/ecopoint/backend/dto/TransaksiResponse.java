package com.ecopoint.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransaksiResponse {
    private Long id;
    private Long nasabahId;
    private String namaNasabah;
    private String jenisSampah;
    private double beratKg;
    private int poinDidapat;
    private LocalDateTime createdAt;
}
