import { useEffect, useState } from 'react';
import { Save, RotateCcw, ExternalLink, Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/adminApi';
import { useAdminToast } from '../../context/AdminToastContext';
import {
  DEFAULT_KONTAK_CONFIG,
  KONTAK_STORAGE_KEY,
  buildKontakPayload,
  extractKontakForm,
  mergeKontakConfig,
  normalizeWaNumber,
} from '../../data/kontakConfig';

export default function KontakAdminPage() {
  const [form, setForm] = useState(() => extractKontakForm(mergeKontakConfig(null)));
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useAdminToast();

  useEffect(() => {
    let active = true;
    adminApi
      .getKontakPage()
      .then((res) => {
        if (!active) return;
        setForm(extractKontakForm(mergeKontakConfig(res?.kontakConfig || res)));
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err.message || 'Gagal memuat data kontak dari server. Menampilkan data lokal/default.');
        setForm(extractKontakForm(mergeKontakConfig(null)));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateField = (field, value) =>
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'nomorUtama') {
        const waLinked =
          !String(prev.waNumber || '').trim() ||
          normalizeWaNumber(prev.waNumber) === normalizeWaNumber(prev.nomorUtama);
        if (waLinked) next.waNumber = normalizeWaNumber(value);
      }
      if (field === 'teleponSiaga') {
        const siagaLinked =
          !String(prev.waSiaga || '').trim() ||
          normalizeWaNumber(prev.waSiaga) === normalizeWaNumber(prev.teleponSiaga);
        if (siagaLinked) next.waSiaga = normalizeWaNumber(value);
      }
      return next;
    });

  const updateJadwal = (idx, field, value) =>
    setForm((prev) => ({
      ...prev,
      jadwal: prev.jadwal.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = buildKontakPayload(form);
      await adminApi.updateKontak(payload);
      try {
        localStorage.setItem(KONTAK_STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // ignore storage quota errors
      }
      setLoadError('');
      toast.success('Data Kontak Resmi berhasil disimpan dan disinkronkan!', 'Kontak Diperbarui');
    } catch (err) {
      toast.error(err.message || 'Gagal menyimpan data kontak ke server.', 'Gagal Menyimpan');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm('Kembalikan seluruh data kontak ke pengaturan awal?')) return;
    setForm(extractKontakForm(DEFAULT_KONTAK_CONFIG));
    try {
      localStorage.removeItem(KONTAK_STORAGE_KEY);
    } catch {
      // ignore
    }
    toast.info('Pengaturan kontak dikembalikan ke default. Klik Simpan untuk menerapkan ke server.', 'Form Direset');
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-card" style={{ padding: 24 }}>
          Memuat konfigurasi halaman Kontak...
        </div>
      </div>
    );
  }

  const waPreview = normalizeWaNumber(form.waNumber || form.nomorUtama);
  const waSiagaPreview = normalizeWaNumber(form.waSiaga || form.teleponSiaga);

  return (
    <form className="admin-page" onSubmit={handleSave}>
      <div className="admin-page-head">
        <div>
          <span className="admin-pill is-success-soft">LAYANAN &amp; DATA • KONTAK RESMI</span>
          <h2 className="admin-page-title mt-1">Kelola Kontak Resmi Desa</h2>
          <p className="admin-page-subtitle">
            Perbarui nomor layanan, email kedinasan, tautan media sosial, lokasi balai desa, jadwal pelayanan, dan kontak siaga darurat.
          </p>
        </div>

        <div className="dash-head__actions">
          <Link to="/kontak" target="_blank" className="btn-pill btn-pill--soft btn-pill--xs">
            <ExternalLink size={14} aria-hidden="true" /> Lihat Halaman Kontak
          </Link>
          <button type="button" onClick={handleReset} className="btn-pill btn-pill--soft btn-pill--xs">
            <RotateCcw size={14} aria-hidden="true" /> Reset Default
          </button>
          <button type="submit" disabled={saving} className="btn-pill btn-pill--primary btn-pill--xs">
            <Save size={14} aria-hidden="true" /> {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="admin-card"
          style={{
            padding: '12px 16px',
            marginBottom: 16,
            borderColor: '#fecaca',
            background: '#fef2f2',
            color: '#991b1b',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
          }}
        >
          <AlertCircle size={16} aria-hidden="true" />
          <span>{loadError}</span>
        </div>
      ) : null}

      {/* 1. Nomor Telepon & WhatsApp Layanan */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Phone size={16} aria-hidden="true" /> 1. Nomor Telepon &amp; WhatsApp Layanan
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          <label className="admin-field">
            <span>Nomor Hotline / Telepon Utama</span>
            <input
              type="text"
              required
              placeholder="Contoh: 0812-3888-1101"
              value={form.nomorUtama}
              onChange={(e) => updateField('nomorUtama', e.target.value)}
            />
            <small>Tampil di kartu ringkasan atas, kartu utama, dan footer situs.</small>
          </label>
          <label className="admin-field">
            <span>Nomor WhatsApp Layanan Warga</span>
            <input
              type="text"
              placeholder="Contoh: 0812-3888-1101 atau 6281238881101"
              value={form.waNumber}
              onChange={(e) => updateField('waNumber', e.target.value)}
            />
            <small>
              {waPreview ? `Tautan tombol: https://wa.me/${waPreview}` : 'Kosongkan untuk memakai nomor hotline utama.'}
            </small>
          </label>
          <label className="admin-field">
            <span>Nomor Telepon Alternatif / Petugas Piket</span>
            <input
              type="text"
              placeholder="Contoh: +62 3888 994 838"
              value={form.nomorAlternatif}
              onChange={(e) => updateField('nomorAlternatif', e.target.value)}
            />
            <small>Dipakai pada kotak nomor alternatif dan tombol Kontak Petugas Piket.</small>
          </label>
        </div>
      </section>

      {/* 2. Email Resmi & Tautan Media Sosial */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Mail size={16} aria-hidden="true" /> 2. Email Kedinasan &amp; Media Sosial
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 14 }}>
          <label className="admin-field">
            <span>Email Kedinasan Utama</span>
            <input
              type="email"
              required
              placeholder="kontak@tambakrigadung.desa.id"
              value={form.emailUtama}
              onChange={(e) => updateField('emailUtama', e.target.value)}
            />
            <small>Tampil di kartu ringkasan, kartu email, footer, dan target mailto.</small>
          </label>
          <label className="admin-field">
            <span>Email Alternatif</span>
            <input
              type="email"
              placeholder="pemdes@tambakrigadung.desa.id"
              value={form.emailAlternatif}
              onChange={(e) => updateField('emailAlternatif', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Handle Media Sosial Resmi</span>
            <input
              type="text"
              placeholder="@desatambakrigadung"
              value={form.handle}
              onChange={(e) => updateField('handle', e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <label className="admin-field">
            <span>URL Instagram</span>
            <input
              type="url"
              placeholder="https://instagram.com/..."
              value={form.instagram}
              onChange={(e) => updateField('instagram', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>URL Facebook</span>
            <input
              type="url"
              placeholder="https://facebook.com/..."
              value={form.facebook}
              onChange={(e) => updateField('facebook', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>URL YouTube</span>
            <input
              type="url"
              placeholder="https://youtube.com/..."
              value={form.youtube}
              onChange={(e) => updateField('youtube', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>URL TikTok</span>
            <input
              type="url"
              placeholder="https://tiktok.com/..."
              value={form.tiktok}
              onChange={(e) => updateField('tiktok', e.target.value)}
            />
          </label>
        </div>
        <small style={{ color: 'var(--c-muted)' }}>
          Kosongkan URL media sosial yang tidak aktif agar tombolnya otomatis dinonaktifkan di halaman publik.
        </small>
      </section>

      {/* 3. Lokasi Balai Desa & Peta */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <MapPin size={16} aria-hidden="true" /> 3. Lokasi Balai Desa &amp; Peta
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, marginBottom: 12 }}>
          <label className="admin-field">
            <span>Alamat Jalan / Dusun</span>
            <input
              type="text"
              required
              placeholder="Jl. Raya Tambakrigadung No. 01 (Tambakboyo)"
              value={form.alamatJalan}
              onChange={(e) => updateField('alamatJalan', e.target.value)}
            />
            <small>Tampil di kartu ringkasan atas dan digabung ke alamat balai desa.</small>
          </label>
          <label className="admin-field">
            <span>Kecamatan, Kabupaten &amp; Kode Pos</span>
            <input
              type="text"
              required
              placeholder="Kec. Tikung, Kab. Lamongan, Jawa Timur 62281"
              value={form.wilayah}
              onChange={(e) => updateField('wilayah', e.target.value)}
            />
            <small>Tampil di keterangan kartu ringkasan dan digabung ke alamat lengkap balai.</small>
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          <label className="admin-field">
            <span>Tautan Petunjuk Arah Google Maps</span>
            <input
              type="url"
              placeholder="https://www.google.com/maps/..."
              value={form.mapsHref}
              onChange={(e) => updateField('mapsHref', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>URL Embed Peta (iframe src)</span>
            <input
              type="url"
              placeholder="https://www.google.com/maps?q=...&output=embed"
              value={form.mapEmbedUrl}
              onChange={(e) => updateField('mapEmbedUrl', e.target.value)}
            />
          </label>
        </div>
      </section>

      {/* 4. Jam Pelayanan & Kontak Siaga Darurat */}
      <section className="admin-card" style={{ padding: 20 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Clock size={16} aria-hidden="true" /> 4. Jadwal Pelayanan &amp; Kontak Siaga Darurat
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 16 }}>
          {form.jadwal.map((slot, idx) => (
            <div
              key={idx}
              style={{
                padding: 12,
                borderRadius: 10,
                background: '#f8faf9',
                border: '1px solid #e5ebe7',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <label className="admin-field">
                <span>Hari (Slot {idx + 1})</span>
                <input
                  type="text"
                  value={slot.hari}
                  onChange={(e) => updateJadwal(idx, 'hari', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Jam Pelayanan</span>
                <input
                  type="text"
                  value={slot.jam}
                  onChange={(e) => updateJadwal(idx, 'jam', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Keterangan</span>
                <input
                  type="text"
                  placeholder="Pelayanan Penuh / Libur Kantor"
                  value={slot.keterangan}
                  onChange={(e) => updateJadwal(idx, 'keterangan', e.target.value)}
                />
              </label>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          <label className="admin-field">
            <span>Nomor Telepon Siaga Darurat</span>
            <input
              type="text"
              placeholder="Contoh: 0812-3888-1101"
              value={form.teleponSiaga}
              onChange={(e) => updateField('teleponSiaga', e.target.value)}
            />
            <small>Tampil pada tombol &quot;HUBUNGI SIAGA&quot; dan otomatis mengarah ke WhatsApp (628...).</small>
          </label>
          <label className="admin-field">
            <span>Nomor WhatsApp Siaga Darurat</span>
            <input
              type="text"
              placeholder="Contoh: 0812-3888-1101 atau 6281238881101"
              value={form.waSiaga}
              onChange={(e) => updateField('waSiaga', e.target.value)}
            />
            <small>
              {waSiagaPreview ? `Tautan tombol: https://wa.me/${waSiagaPreview}` : 'Kosongkan untuk memakai nomor siaga.'}
            </small>
          </label>
        </div>
      </section>
    </form>
  );
}
