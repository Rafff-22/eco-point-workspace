class Nasabah {
  final int id;
  final int userId;
  final String username;
  final String namaLengkap;
  final int totalPoin;

  Nasabah({
    required this.id,
    required this.userId,
    required this.username,
    required this.namaLengkap,
    required this.totalPoin,
  });

  factory Nasabah.fromJson(Map<String, dynamic> json) {
    return Nasabah(
      id: json['id'] ?? 0,
      userId: json['userId'] ?? 0,
      username: json['username'] ?? '',
      namaLengkap: json['namaLengkap'] ?? '',
      totalPoin: json['totalPoin'] ?? 0,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'userId': userId,
      'username': username,
      'namaLengkap': namaLengkap,
      'totalPoin': totalPoin,
    };
  }
}
