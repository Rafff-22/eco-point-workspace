class Transaksi {
  final int id;
  final int nasabahId;
  final String namaNasabah;
  final String jenisSampah;
  final double beratKg;
  final int poinDidapat;
  final String createdAt;

  Transaksi({
    required this.id,
    required this.nasabahId,
    required this.namaNasabah,
    required this.jenisSampah,
    required this.beratKg,
    required this.poinDidapat,
    required this.createdAt,
  });

  factory Transaksi.fromJson(Map<String, dynamic> json) {
    return Transaksi(
      id: json['id'] ?? 0,
      nasabahId: json['nasabahId'] ?? 0,
      namaNasabah: json['namaNasabah'] ?? '',
      jenisSampah: json['jenisSampah'] ?? '',
      beratKg: (json['beratKg'] as num?)?.toDouble() ?? 0.0,
      poinDidapat: json['poinDidapat'] ?? 0,
      createdAt: json['createdAt'] ?? '',
    );
  }
}
