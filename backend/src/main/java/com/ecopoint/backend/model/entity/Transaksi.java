package com.ecopoint.backend.model.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "transaksi")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaksi {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "nasabah_id", nullable = false)
    private Nasabah nasabah;

    @Column(nullable = false, length = 50)
    private String jenisSampah;

    @Column(nullable = false)
    private double beratKg;

    @Column(nullable = false)
    private int poinDidapat;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
