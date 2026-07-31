package com.ecopoint.backend.model.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "nasabah")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Nasabah {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 100)
    private String namaLengkap;

    @Column(nullable = false)
    @Builder.Default
    private int totalPoin = 0;
}
