export const KONTAK_STORAGE_KEY = 'tambakrigadung_kontak_config';

export function normalizeWaNumber(raw = '') {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}

export function normalizeTelHref(raw = '') {
  const clean = String(raw || '').trim();
  if (!clean) return '';
  const hasPlus = clean.startsWith('+');
  const digits = clean.replace(/\D/g, '');
  if (!digits) return '';
  if (hasPlus || digits.startsWith('62')) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export function normalizeSafeUrl(raw = '') {
  const clean = String(raw || '').trim();
  if (!clean) return '';
  return /^https?:\/\//i.test(clean) ? clean : '';
}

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
      nilai: '0812-3888-1101',
      deskripsi: 'Hubungi hotline darurat desa atau kirim pesan ke aparat desa secara langsung.',
    },
    {
      key: 'email',
      eyebrow: 'KORESPONDENSI FORMAL',
      judul: 'Email Kedinasan',
      nilai: 'kontak@tambakrigadung.desa.id',
      deskripsi: 'Untuk surat-menyurat resmi, permohonan data publik, studi akademis, dan kemitraan lembaga.',
    },
    {
      key: 'kantor',
      eyebrow: 'PUSAT PELAYANAN',
      judul: 'Kantor Balai Desa',
      nilai: 'Jl. Raya Tambakrigadung No. 01 (Tambakboyo)',
      deskripsi: 'Kec. Tikung, Kab. Lamongan, Jawa Timur 62281',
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
    alamatJalan: 'Jl. Raya Tambakrigadung No. 01 (Tambakboyo)',
    wilayah: 'Kec. Tikung, Kab. Lamongan, Jawa Timur 62281',
    alamat: 'Jl. Raya Tambakrigadung No. 01 (Tambakboyo), Kec. Tikung, Kab. Lamongan, Jawa Timur 62281',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=Balai%20Desa%20Tambakrigadung%20Tikung%20Lamongan',
    mapEmbedUrl: 'https://www.google.com/maps?q=Tambakrigadung,+Tikung,+Lamongan+Regency,+East+Java&output=embed',
    teleponPiket: '+62 3888 994 838',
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

const pickText = (val, fallback) => (typeof val === 'string' && val.trim() ? val : fallback);

export function mergeKontakConfig(remote) {
  const candidate = remote?.kontakConfig ?? remote;
  const isValidRemote =
    candidate &&
    typeof candidate === 'object' &&
    !Array.isArray(candidate) &&
    Boolean(
      candidate.hero ||
        candidate.sapa ||
        candidate.balai ||
        candidate.ringkasan ||
        candidate.darurat
    );
  const src = isValidRemote ? candidate : null;
  let local = null;
  try {
    const raw = localStorage.getItem(KONTAK_STORAGE_KEY);
    if (raw) local = JSON.parse(raw);
  } catch {
    local = null;
  }
  const active = src || local;
  if (!active) return DEFAULT_KONTAK_CONFIG;

  const def = DEFAULT_KONTAK_CONFIG;
  const rawTel = active.sapa?.teleponCard || {};
  const rawEmail = active.sapa?.emailCard || {};
  const rawSosmed = active.sapa?.sosmedCard || {};
  const rawBalai = active.balai || {};
  const rawDarurat = active.darurat || {};
  const rawRingkasan = Array.isArray(active.ringkasan) ? active.ringkasan : [];
  const ringByKey = (key) => rawRingkasan.find((r) => r?.key === key);

  const nomorUtama = pickText(rawTel.nomorUtama, ringByKey('telepon')?.nilai || def.sapa.teleponCard.nomorUtama);
  const nomorAlternatif = rawTel.nomorAlternatif ?? def.sapa.teleponCard.nomorAlternatif;
  const waNumber = rawTel.waNumber ?? def.sapa.teleponCard.waNumber;

  const emailUtama = pickText(rawEmail.emailUtama, ringByKey('email')?.nilai || def.sapa.emailCard.emailUtama);
  const emailAlternatif = rawEmail.emailAlternatif ?? def.sapa.emailCard.emailAlternatif;

  const alamatJalan =
    rawBalai.alamatJalan ??
    (rawBalai.alamat && !rawBalai.wilayah ? rawBalai.alamat : null) ??
    ringByKey('kantor')?.nilai ??
    def.balai.alamatJalan;
  const wilayah = rawBalai.wilayah ?? ringByKey('kantor')?.deskripsi ?? def.balai.wilayah;
  const alamatLengkap =
    [alamatJalan, wilayah].filter(Boolean).join(', ') ||
    pickText(rawBalai.alamat, def.balai.alamat);

  return {
    hero: {
      badge: pickText(active.hero?.badge, def.hero.badge),
      judulUtama: pickText(active.hero?.judulUtama, def.hero.judulUtama),
      judulAksen: pickText(active.hero?.judulAksen, def.hero.judulAksen),
      deskripsi: pickText(active.hero?.deskripsi, def.hero.deskripsi),
      fitur1: pickText(active.hero?.fitur1, def.hero.fitur1),
      fitur2: pickText(active.hero?.fitur2, def.hero.fitur2),
      ctaLabel: pickText(active.hero?.ctaLabel, def.hero.ctaLabel),
    },
    ringkasan: [
      { ...def.ringkasan[0], nilai: nomorUtama },
      { ...def.ringkasan[1], nilai: emailUtama },
      { ...def.ringkasan[2], nilai: alamatJalan || def.ringkasan[2].nilai, deskripsi: wilayah || def.ringkasan[2].deskripsi },
    ],
    sapa: {
      eyebrow: pickText(active.sapa?.eyebrow, def.sapa.eyebrow),
      judul: pickText(active.sapa?.judul, def.sapa.judul),
      deskripsi: pickText(active.sapa?.deskripsi, def.sapa.deskripsi),
      teleponCard: {
        ...def.sapa.teleponCard,
        nomorUtama,
        nomorAlternatif,
        waNumber,
      },
      emailCard: {
        ...def.sapa.emailCard,
        emailUtama,
        emailAlternatif,
      },
      sosmedCard: {
        ...def.sapa.sosmedCard,
        handle: rawSosmed.handle ?? def.sapa.sosmedCard.handle,
        instagram: rawSosmed.instagram ?? def.sapa.sosmedCard.instagram,
        facebook: rawSosmed.facebook ?? def.sapa.sosmedCard.facebook,
        youtube: rawSosmed.youtube ?? def.sapa.sosmedCard.youtube,
        tiktok: rawSosmed.tiktok ?? def.sapa.sosmedCard.tiktok,
      },
    },
    balai: {
      ...def.balai,
      statusBadge: pickText(rawBalai.statusBadge, def.balai.statusBadge),
      judul: pickText(rawBalai.judul, def.balai.judul),
      alamatJalan,
      wilayah,
      alamat: alamatLengkap,
      mapsHref: rawBalai.mapsHref ?? def.balai.mapsHref,
      mapEmbedUrl: rawBalai.mapEmbedUrl ?? def.balai.mapEmbedUrl,
      teleponPiket: rawBalai.teleponPiket ?? nomorAlternatif,
      jadwal:
        Array.isArray(rawBalai.jadwal) && rawBalai.jadwal.length > 0
          ? rawBalai.jadwal
          : def.balai.jadwal,
    },
    darurat: {
      ...def.darurat,
      eyebrow: pickText(rawDarurat.eyebrow, def.darurat.eyebrow),
      judul: pickText(rawDarurat.judul, def.darurat.judul),
      deskripsi: pickText(rawDarurat.deskripsi, def.darurat.deskripsi),
      teleponSiaga: rawDarurat.teleponSiaga ?? def.darurat.teleponSiaga,
      waSiaga: rawDarurat.waSiaga ?? def.darurat.waSiaga,
    },
  };
}

export function extractKontakForm(config) {
  const k = config || DEFAULT_KONTAK_CONFIG;
  return {
    nomorUtama: k.sapa.teleponCard.nomorUtama || '',
    waNumber: k.sapa.teleponCard.waNumber || '',
    nomorAlternatif: k.sapa.teleponCard.nomorAlternatif || k.balai.teleponPiket || '',
    emailUtama: k.sapa.emailCard.emailUtama || '',
    emailAlternatif: k.sapa.emailCard.emailAlternatif || '',
    handle: k.sapa.sosmedCard.handle || '',
    instagram: k.sapa.sosmedCard.instagram || '',
    facebook: k.sapa.sosmedCard.facebook || '',
    youtube: k.sapa.sosmedCard.youtube || '',
    tiktok: k.sapa.sosmedCard.tiktok || '',
    alamatJalan: k.balai.alamatJalan || '',
    wilayah: k.balai.wilayah || '',
    mapsHref: k.balai.mapsHref || '',
    mapEmbedUrl: k.balai.mapEmbedUrl || '',
    jadwal: (k.balai.jadwal || DEFAULT_KONTAK_CONFIG.balai.jadwal).map((j) => ({
      hari: j.hari || '',
      jam: j.jam || '',
      keterangan: j.keterangan || '',
    })),
    teleponSiaga: k.darurat.teleponSiaga || '',
    waSiaga: k.darurat.waSiaga || '',
  };
}

export function buildKontakPayload(form) {
  const alamatJalan = String(form.alamatJalan || '').trim();
  const wilayah = String(form.wilayah || '').trim();
  return {
    ringkasan: [
      { key: 'telepon', nilai: String(form.nomorUtama || '').trim() },
      { key: 'email', nilai: String(form.emailUtama || '').trim() },
      { key: 'kantor', nilai: alamatJalan, deskripsi: wilayah },
    ],
    sapa: {
      teleponCard: {
        nomorUtama: String(form.nomorUtama || '').trim(),
        waNumber: String(form.waNumber || '').trim(),
        nomorAlternatif: String(form.nomorAlternatif || '').trim(),
      },
      emailCard: {
        emailUtama: String(form.emailUtama || '').trim(),
        emailAlternatif: String(form.emailAlternatif || '').trim(),
      },
      sosmedCard: {
        handle: String(form.handle || '').trim(),
        instagram: String(form.instagram || '').trim(),
        facebook: String(form.facebook || '').trim(),
        youtube: String(form.youtube || '').trim(),
        tiktok: String(form.tiktok || '').trim(),
      },
    },
    balai: {
      alamatJalan,
      wilayah,
      alamat: [alamatJalan, wilayah].filter(Boolean).join(', '),
      teleponPiket: String(form.nomorAlternatif || '').trim(),
      mapsHref: String(form.mapsHref || '').trim(),
      mapEmbedUrl: String(form.mapEmbedUrl || '').trim(),
      jadwal: (form.jadwal || []).map((j) => ({
        hari: String(j.hari || '').trim(),
        jam: String(j.jam || '').trim(),
        keterangan: String(j.keterangan || '').trim(),
      })),
    },
    darurat: {
      teleponSiaga: String(form.teleponSiaga || '').trim(),
      waSiaga: String(form.waSiaga || '').trim(),
    },
  };
}
