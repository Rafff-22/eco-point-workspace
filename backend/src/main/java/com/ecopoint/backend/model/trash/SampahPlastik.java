package com.ecopoint.backend.model.trash;

public class SampahPlastik extends KategoriSampah {
    private static final int POIN_PER_KG = 2000;

    @Override
    public int calculatePoint(double beratKg) {
        return (int) Math.round(beratKg * POIN_PER_KG);
    }
}
