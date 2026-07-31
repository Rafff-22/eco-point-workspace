import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/nasabah.dart';
import '../models/transaksi.dart';

class ApiService {
  // Use 10.0.2.2 for Android emulator, localhost for web/desktop, or your local IP for physical devices
  static const String baseUrl = 'http://localhost:8080/api';

  static Future<List<Nasabah>> getNasabahList() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/admin/nasabah'));
      if (response.statusCode == 200) {
        List<dynamic> body = jsonDecode(response.body);
        return body.map((dynamic item) => Nasabah.fromJson(item)).toList();
      } else {
        throw Exception('Gagal memuat daftar nasabah (${response.statusCode})');
      }
    } catch (e) {
      throw Exception('Koneksi error: $e');
    }
  }

  static Future<Nasabah> getNasabahDashboard(int userId) async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/nasabah/dashboard/$userId'));
      if (response.statusCode == 200) {
        return Nasabah.fromJson(jsonDecode(response.body));
      } else {
        throw Exception('Gagal memuat dashboard nasabah (${response.statusCode})');
      }
    } catch (e) {
      throw Exception('Koneksi error: $e');
    }
  }

  static Future<List<Transaksi>> getTransaksiHistory(int nasabahId) async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/nasabah/transaksi/$nasabahId'));
      if (response.statusCode == 200) {
        List<dynamic> body = jsonDecode(response.body);
        return body.map((dynamic item) => Transaksi.fromJson(item)).toList();
      } else {
        throw Exception('Gagal memuat riwayat transaksi (${response.statusCode})');
      }
    } catch (e) {
      throw Exception('Koneksi error: $e');
    }
  }
}
