package com.ecopoint.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransaksiRequest {
    private Long nasabahId;
    private String jenisSampah;
    private double beratKg;
}
