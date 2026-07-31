package com.ecopoint.backend.model.trash;

public class TrashCategoryFactory {
    public static KategoriSampah getCategory(String jenisSampah) {
        if (jenisSampah == null) {
            throw new IllegalArgumentException("Jenis sampah tidak boleh null");
        }
        switch (jenisSampah.toUpperCase()) {
            case "PLASTIK":
                return new SampahPlastik();
            case "ELEKTRONIK":
                return new SampahElektronik();
            default:
                throw new IllegalArgumentException("Kategori sampah tidak dikenal: " + jenisSampah);
        }
    }
}
