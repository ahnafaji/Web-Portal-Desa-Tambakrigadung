export const KONTAK_STORAGE_KEY = 'tambakrigadung_kontak_config';

export const DEFAULT_KONTAK_CONFIG = {
  hero: {
    badge: 'HUBUNGI PEMERINTAH DESA',
    judulUtama: 'Kontak Resmi',
    judulAksen: 'Desa Tambakrigadung',
    deskripsi:
      'Kecamatan Tikung, Kabupaten Lamongan. Kantor pelayanan desa siap melayani keperluan administrasi, mendengarkan saran, serta menjawab setiap pertanyaan warga.',
    fitur1: 'Layanan Terpadu Satu Pintu',
    fitur2: 'Respon Cepat 1x24 Jam Kerja',
    ctaLabel: 'Lihat Lokasi & Kontak',
  },
  ringkasan: [
    {
      key: 'telepon',
      eyebrow: 'HUBUNGI LAYANAN WARGA',
      judul: 'Telepon & WhatsApp',
      nilai: '+62 3888 994 838',
      deskripsi: 'Hubungi hotline darurat desa atau kirim pesan ke aparat desa secara langsung.',
    },
    {
      key: 'email',
      eyebrow: 'KORESPONDENSI FORMAL',
      judul: 'Email Kedinasan',
      nilai: 'pemdes@tambakrigadung.desa.id',
      deskripsi: 'Untuk surat-menyurat resmi, permohonan data publik, studi akademis, dan kemitraan lembaga.',
    },
    {
      key: 'kantor',
      eyebrow: 'PUSAT PELAYANAN',
      judul: 'Kantor Balai Desa',
      nilai: 'Jl. Raya Tambakrigadung No. 01',
      deskripsi: 'Kecamatan Tikung, Kabupaten Lamongan, Jawa Timur, Kode Pos 62281.',
    },
  ],
  sapa: {
    eyebrow: 'SAPA PENGURUS DESA',
    judul: 'Kami Selalu Siap Membantu dan Mendengar Suara Anda.',
    deskripsi:
      'Pemerintah Desa Tambakrigadung mengedepankan keterbukaan informasi, pelayanan ramah, dan transparansi publik. Hubungi perangkat desa secara langsung melalui saluran komunikasi resmi di bawah ini.',
    teleponCard: {
      badge: 'HOTLINE 24 JAM',
      eyebrow: 'LAYANAN TELEPON & WA',
      nomorUtama: '0812-3888-1101',
      deskripsi: 'Hotline darurat dan informasi kondisi darurat cepat masyarakat.',
      labelAlternatif: 'Nomor Alternatif Desa',
      nomorAlternatif: '+62 3888 994 838',
      ctaLabel: 'Chat WhatsApp',
      waNumber: '6281238881101',
    },
    emailCard: {
      badge: 'EMAIL RESMI',
      eyebrow: 'KORESPONDENSI KEDINASAN',
      emailUtama: 'kontak@tambakrigadung.desa.id',
      deskripsi: 'Surat-menyurat formal, permohonan data publik, serta kemitraan & kolaborasi.',
      labelAlternatif: 'Email Alternatif Pemerintah',
      emailAlternatif: 'pemdes@tambakrigadung.desa.id',
      ctaLabel: 'Kirim Email Kedinasan',
    },
    sosmedCard: {
      badge: 'SOSIAL MEDIA',
      eyebrow: 'PUBLIKASI & KABAR DESA',
      judul: 'Media Sosial Resmi',
      deskripsi: 'Kanal informasi kegiatan, transparansi pembangunan, dan berita warga desa.',
      handle: '@desatambakrigadung',
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      youtube: 'https://youtube.com',
      tiktok: 'https://tiktok.com',
    },
  },
  balai: {
    statusBadge: 'BUKA HARI INI',
    judul: 'Kantor Balai Desa Tambakrigadung',
    alamat: 'Jl. Raya Tambakrigadung No. 01 (Tambakboyo), Kec. Tikung, Kab. Lamongan, Jawa Timur 62281',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=Balai%20Desa%20Tambakrigadung%20Tikung%20Lamongan',
    mapEmbedUrl: 'https://www.google.com/maps?q=Tambakrigadung,+Tikung,+Lamongan+Regency,+East+Java&output=embed',
    teleponPiket: '6281238881101',
    jadwalTitle: 'JADWAL PELAYANAN ADMINISTRASI WARGA',
    zonaWaktu: 'Waktu Indonesia Barat (WIB)',
    jadwal: [
      { hari: 'Senin – Kamis', jam: '08:00 – 15:30', keterangan: 'Pelayanan Penuh' },
      { hari: 'Jumat', jam: '08:00 – 14:30', keterangan: 'Pelayanan Penuh' },
      { hari: 'Sabtu – Minggu', jam: 'Libur Kantor', keterangan: '' },
    ],
  },
  darurat: {
    eyebrow: 'PELAYANAN DARURAT & TANGGAP CEPAT',
    judul: 'Membutuhkan Bantuan Mendesak Warga?',
    deskripsi:
      'Untuk keadaan bencana alam, laporan kondisi darurat, atau gangguan ketertiban di wilayah lingkungan Tambakrigadung, hubungi pos komando siaga desa.',
    teleponSiaga: '0812-3888-1101',
    waSiaga: '6281238881101',
  },
};

export function mergeKontakConfig(remote) {
  const src = remote && remote.hero && remote.sapa ? remote : null;
  let local = null;
  try {
    const raw = localStorage.getItem(KONTAK_STORAGE_KEY);
    if (raw) local = JSON.parse(raw);
  } catch {
    local = null;
  }
  const active = src || local;
  if (!active) return DEFAULT_KONTAK_CONFIG;

  return {
    hero: { ...DEFAULT_KONTAK_CONFIG.hero, ...(active.hero || {}) },
    ringkasan:
      Array.isArray(active.ringkasan) && active.ringkasan.length === 3
        ? active.ringkasan
        : DEFAULT_KONTAK_CONFIG.ringkasan,
    sapa: {
      ...DEFAULT_KONTAK_CONFIG.sapa,
      ...(active.sapa || {}),
      teleponCard: { ...DEFAULT_KONTAK_CONFIG.sapa.teleponCard, ...(active.sapa?.teleponCard || {}) },
      emailCard: { ...DEFAULT_KONTAK_CONFIG.sapa.emailCard, ...(active.sapa?.emailCard || {}) },
      sosmedCard: { ...DEFAULT_KONTAK_CONFIG.sapa.sosmedCard, ...(active.sapa?.sosmedCard || {}) },
    },
    balai: {
      ...DEFAULT_KONTAK_CONFIG.balai,
      ...(active.balai || {}),
      jadwal:
        Array.isArray(active.balai?.jadwal) && active.balai.jadwal.length > 0
          ? active.balai.jadwal
          : DEFAULT_KONTAK_CONFIG.balai.jadwal,
    },
    darurat: { ...DEFAULT_KONTAK_CONFIG.darurat, ...(active.darurat || {}) },
  };
}
