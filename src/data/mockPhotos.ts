// Foto asli berlisensi bebas dari Wikimedia Commons, disimpan lokal di public/photos.
// Lokasi foto bukan titik laporan sebenarnya; dipakai sebagai contoh data simulasi.

export interface PhotoCredit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  title: string;
}

export const MOCK_PHOTOS = {
  drainaseTersumbat: "/photos/drainase-tersumbat.jpg",
  sampahMenumpuk: "/photos/sampah-menumpuk.jpg",
  sampahTrotoar: "/photos/sampah-trotoar.jpg",
  genanganJalan: "/photos/genangan-jalan.jpg",
  fotoKabur: "/photos/foto-minim-cahaya.jpg",
};

export const HERO_PHOTO = "/photos/pantai-losari.jpg";

const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  [MOCK_PHOTOS.drainaseTersumbat]: {
    title: "Sampah di selokan dekat sekolah, Bali (dipotong)",
    author: "DayakSibiriak",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: commons("Waste in rain gutter near school Bali.jpg"),
  },
  [MOCK_PHOTOS.sampahMenumpuk]: {
    title: "Sampah di simpang Jl. Gabus, Pekanbaru",
    author: "Aldo samulo",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: commons(
      "Sampah di simpang Jalan Gabus dan Jalan Tuanku Tambusai Pekanbaru Riau.JPG"
    ),
  },
  [MOCK_PHOTOS.sampahTrotoar]: {
    title: "Sampah di tepi jalan, Pekanbaru",
    author: "Aldo samulo",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: commons("Sampah Pekanbaru.JPG"),
  },
  [MOCK_PHOTOS.genanganJalan]: {
    title: "Jalan kampung terendam banjir, Gorontalo 2024",
    author: "Sandy Syafrudin Nina",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: commons("Akses jalan kampung yang terendam banjir Gorontalo 2024.jpg"),
  },
  [MOCK_PHOTOS.fotoKabur]: {
    title: "Banjir malam hari, Tangerang",
    author: "PaleontoNicus",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: commons("Banjir Jembatan Alamanda Garden City Tangerang Malam.jpg"),
  },
  [HERO_PHOTO]: {
    title: "Pantai Losari, Makassar",
    author: "Fhikri Latifi",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: commons("Pantai Losari Makassar.jpg"),
  },
};
