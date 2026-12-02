import { useEffect, useState } from 'react';
import { Save, RotateCcw, ExternalLink, Phone, Mail, Landmark, Clock, MapPin, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/adminApi';
import { useAdminToast } from '../../context/AdminToastContext';
import {
  DEFAULT_KONTAK_CONFIG,
  KONTAK_STORAGE_KEY,
  mergeKontakConfig,
} from '../../data/kontakConfig';

export default function KontakAdminPage() {
  const [form, setForm] = useState(() => mergeKontakConfig(null));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const toast = useAdminToast();

  useEffect(() => {
    let active = true;
    adminApi
      .getKontakPage()
      .then((res) => {
        if (!active) return;
        setForm(mergeKontakConfig(res?.kontakConfig || res));
      })
      .catch(() => {
        if (active) setForm(mergeKontakConfig(null));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateHero = (field, val) =>
    setForm((prev) => ({ ...prev, hero: { ...prev.hero, [field]: val } }));

  const updateRingkasan = (idx, field, val) =>
    setForm((prev) => ({
      ...prev,
      ringkasan: prev.ringkasan.map((item, i) => (i === idx ? { ...item, [field]: val } : item)),
    }));

  const updateSapa = (field, val) =>
    setForm((prev) => ({ ...prev, sapa: { ...prev.sapa, [field]: val } }));

  const updateSapaCard = (cardKey, field, val) =>
    setForm((prev) => ({
      ...prev,
      sapa: {
        ...prev.sapa,
        [cardKey]: { ...prev.sapa[cardKey], [field]: val },
      },
    }));

  const updateBalai = (field, val) =>
    setForm((prev) => ({ ...prev, balai: { ...prev.balai, [field]: val } }));

  const updateJadwal = (idx, field, val) =>
    setForm((prev) => ({
      ...prev,
      balai: {
        ...prev.balai,
        jadwal: prev.balai.jadwal.map((j, i) => (i === idx ? { ...j, [field]: val } : j)),
      },
    }));

  const updateDarurat = (field, val) =>
    setForm((prev) => ({ ...prev, darurat: { ...prev.darurat, [field]: val } }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      try {
        localStorage.setItem(KONTAK_STORAGE_KEY, JSON.stringify(form));
      } catch {
        // ignore storage quota errors
      }
      await adminApi.updateKontak(form).catch(() => null);
      toast?.showToast?.('Data halaman Kontak Resmi berhasil disimpan!', 'success');
    } catch (err) {
      toast?.showToast?.(err.message || 'Gagal menyimpan data kontak', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm('Kembalikan seluruh data kontak ke pengaturan awal?')) return;
    setForm(DEFAULT_KONTAK_CONFIG);
    try {
      localStorage.removeItem(KONTAK_STORAGE_KEY);
    } catch {
      // ignore
    }
    toast?.showToast?.('Pengaturan kontak dikembalikan ke default. Klik Simpan untuk menerapkan ke server.', 'info');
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

  return (
    <form className="admin-page" onSubmit={handleSave}>
      <div className="admin-page-head">
        <div>
          <span className="admin-pill is-success-soft">LAYANAN &amp; DATA • KONTAK RESMI</span>
          <h2 className="admin-page-title mt-1">Kelola Halaman Kontak Resmi Desa</h2>
          <p className="admin-page-subtitle">
            Perbarui informasi kontak, hotline WhatsApp, email kedinasan, media sosial, jadwal pelayanan, serta lokasi balai desa yang tampil pada halaman publik.
          </p>
        </div>

        <div className="dash-head__actions">
          <Link to="/kontak" target="_blank" className="btn-pill btn-pill--soft btn-pill--xs">
            <ExternalLink size={14} /> Lihat Halaman Kontak
          </Link>
          <button type="button" onClick={handleReset} className="btn-pill btn-pill--soft btn-pill--xs">
            <RotateCcw size={14} /> Reset Default
          </button>
          <button type="submit" disabled={saving} className="btn-pill btn-pill--primary btn-pill--xs">
            <Save size={14} /> {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </div>

      {/* 1. Hero Banner */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Landmark size={16} /> 1. Hero Banner Halaman Kontak
        </h3>
        <div className="admin-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          <label className="admin-field">
            <span>Badge Atas</span>
            <input
              type="text"
              value={form.hero.badge}
              onChange={(e) => updateHero('badge', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Judul Utama</span>
            <input
              type="text"
              value={form.hero.judulUtama}
              onChange={(e) => updateHero('judulUtama', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Judul Aksen (Miring)</span>
            <input
              type="text"
              value={form.hero.judulAksen}
              onChange={(e) => updateHero('judulAksen', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Teks Tombol Hero</span>
            <input
              type="text"
              value={form.hero.ctaLabel}
              onChange={(e) => updateHero('ctaLabel', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Sorotan Fitur 1</span>
            <input
              type="text"
              value={form.hero.fitur1}
              onChange={(e) => updateHero('fitur1', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Sorotan Fitur 2</span>
            <input
              type="text"
              value={form.hero.fitur2}
              onChange={(e) => updateHero('fitur2', e.target.value)}
            />
          </label>
        </div>
        <label className="admin-field" style={{ marginTop: 12 }}>
          <span>Deskripsi Hero</span>
          <textarea
            rows={2}
            value={form.hero.deskripsi}
            onChange={(e) => updateHero('deskripsi', e.target.value)}
          />
        </label>
      </section>

      {/* 2. 3 Kartu Ringkasan Atas */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Phone size={16} /> 2. Tiga Kartu Ringkasan Kontak Utama
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          {form.ringkasan.map((card, idx) => (
            <div key={card.key} style={{ padding: 14, borderRadius: 12, background: '#f8faf9', border: '1px solid #e5ebe7', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <label className="admin-field">
                <span>Eyebrow Kartu {idx + 1}</span>
                <input
                  type="text"
                  value={card.eyebrow}
                  onChange={(e) => updateRingkasan(idx, 'eyebrow', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Judul Kartu</span>
                <input
                  type="text"
                  value={card.judul}
                  onChange={(e) => updateRingkasan(idx, 'judul', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Nilai Utama (Nomor / Email / Alamat)</span>
                <input
                  type="text"
                  value={card.nilai}
                  onChange={(e) => updateRingkasan(idx, 'nilai', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Keterangan Singkat</span>
                <textarea
                  rows={2}
                  value={card.deskripsi}
                  onChange={(e) => updateRingkasan(idx, 'deskripsi', e.target.value)}
                />
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Section Sapa Pengurus Desa & 3 Saluran Komunikasi */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Mail size={16} /> 3. Bagian "Sapa Pengurus Desa" &amp; Saluran Resmi
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 14 }}>
          <label className="admin-field">
            <span>Eyebrow Section</span>
            <input
              type="text"
              value={form.sapa.eyebrow}
              onChange={(e) => updateSapa('eyebrow', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Judul Section</span>
            <input
              type="text"
              value={form.sapa.judul}
              onChange={(e) => updateSapa('judul', e.target.value)}
            />
          </label>
        </div>
        <label className="admin-field" style={{ marginBottom: 16 }}>
          <span>Deskripsi Section</span>
          <textarea
            rows={2}
            value={form.sapa.deskripsi}
            onChange={(e) => updateSapa('deskripsi', e.target.value)}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          {/* Telepon & WA */}
          <div style={{ padding: 14, borderRadius: 12, background: '#f8faf9', border: '1px solid #e5ebe7', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong>Kartu Telepon &amp; WhatsApp</strong>
            <label className="admin-field">
              <span>Nomor Hotline Utama</span>
              <input
                type="text"
                value={form.sapa.teleponCard.nomorUtama}
                onChange={(e) => updateSapaCard('teleponCard', 'nomorUtama', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>Nomor WhatsApp (Format 628...)</span>
              <input
                type="text"
                value={form.sapa.teleponCard.waNumber}
                onChange={(e) => updateSapaCard('teleponCard', 'waNumber', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>Nomor Alternatif Desa</span>
              <input
                type="text"
                value={form.sapa.teleponCard.nomorAlternatif}
                onChange={(e) => updateSapaCard('teleponCard', 'nomorAlternatif', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>Deskripsi</span>
              <textarea
                rows={2}
                value={form.sapa.teleponCard.deskripsi}
                onChange={(e) => updateSapaCard('teleponCard', 'deskripsi', e.target.value)}
              />
            </label>
          </div>

          {/* Email */}
          <div style={{ padding: 14, borderRadius: 12, background: '#f8faf9', border: '1px solid #e5ebe7', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong>Kartu Email Kedinasan</strong>
            <label className="admin-field">
              <span>Email Utama</span>
              <input
                type="email"
                value={form.sapa.emailCard.emailUtama}
                onChange={(e) => updateSapaCard('emailCard', 'emailUtama', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>Email Alternatif</span>
              <input
                type="email"
                value={form.sapa.emailCard.emailAlternatif}
                onChange={(e) => updateSapaCard('emailCard', 'emailAlternatif', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>Deskripsi</span>
              <textarea
                rows={2}
                value={form.sapa.emailCard.deskripsi}
                onChange={(e) => updateSapaCard('emailCard', 'deskripsi', e.target.value)}
              />
            </label>
          </div>

          {/* Sosial Media */}
          <div style={{ padding: 14, borderRadius: 12, background: '#f8faf9', border: '1px solid #e5ebe7', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong>Kartu Media Sosial Resmi</strong>
            <label className="admin-field">
              <span>Handle Resmi</span>
              <input
                type="text"
                value={form.sapa.sosmedCard.handle}
                onChange={(e) => updateSapaCard('sosmedCard', 'handle', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>URL Instagram</span>
              <input
                type="url"
                value={form.sapa.sosmedCard.instagram}
                onChange={(e) => updateSapaCard('sosmedCard', 'instagram', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>URL Facebook</span>
              <input
                type="url"
                value={form.sapa.sosmedCard.facebook}
                onChange={(e) => updateSapaCard('sosmedCard', 'facebook', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>URL YouTube</span>
              <input
                type="url"
                value={form.sapa.sosmedCard.youtube}
                onChange={(e) => updateSapaCard('sosmedCard', 'youtube', e.target.value)}
              />
            </label>
            <label className="admin-field">
              <span>URL TikTok</span>
              <input
                type="url"
                value={form.sapa.sosmedCard.tiktok}
                onChange={(e) => updateSapaCard('sosmedCard', 'tiktok', e.target.value)}
              />
            </label>
          </div>
        </div>
      </section>

      {/* 4. Balai Desa, Jadwal Pelayanan & Peta */}
      <section className="admin-card" style={{ padding: 20, marginBottom: 16 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <Clock size={16} /> 4. Kantor Balai Desa, Jadwal Pelayanan &amp; Peta Lokasi
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 14 }}>
          <label className="admin-field">
            <span>Status Pill (misal: BUKA HARI INI)</span>
            <input
              type="text"
              value={form.balai.statusBadge}
              onChange={(e) => updateBalai('statusBadge', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Nama Kantor Balai</span>
            <input
              type="text"
              value={form.balai.judul}
              onChange={(e) => updateBalai('judul', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Nomor Petugas Piket</span>
            <input
              type="text"
              value={form.balai.teleponPiket}
              onChange={(e) => updateBalai('teleponPiket', e.target.value)}
            />
          </label>
        </div>

        <label className="admin-field" style={{ marginBottom: 12 }}>
          <span>Alamat Lengkap Balai Desa</span>
          <textarea
            rows={2}
            value={form.balai.alamat}
            onChange={(e) => updateBalai('alamat', e.target.value)}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 16 }}>
          <label className="admin-field">
            <span>Link Google Maps (Tombol Petunjuk Arah)</span>
            <input
              type="url"
              value={form.balai.mapsHref}
              onChange={(e) => updateBalai('mapsHref', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>URL Embed Peta (iframe src)</span>
            <input
              type="url"
              value={form.balai.mapEmbedUrl}
              onChange={(e) => updateBalai('mapEmbedUrl', e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {form.balai.jadwal.map((j, idx) => (
            <div key={idx} style={{ padding: 12, borderRadius: 10, background: '#f8faf9', border: '1px solid #e5ebe7', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label className="admin-field">
                <span>Hari</span>
                <input
                  type="text"
                  value={j.hari}
                  onChange={(e) => updateJadwal(idx, 'hari', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Jam Pelayanan</span>
                <input
                  type="text"
                  value={j.jam}
                  onChange={(e) => updateJadwal(idx, 'jam', e.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Keterangan</span>
                <input
                  type="text"
                  value={j.keterangan}
                  onChange={(e) => updateJadwal(idx, 'keterangan', e.target.value)}
                />
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Banner Pelayanan Darurat */}
      <section className="admin-card" style={{ padding: 20 }}>
        <h3 className="dash-card-title" style={{ marginBottom: 14 }}>
          <ShieldAlert size={16} /> 5. Banner Bantuan Mendesak &amp; Siaga Darurat
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 12 }}>
          <label className="admin-field">
            <span>Eyebrow Banner</span>
            <input
              type="text"
              value={form.darurat.eyebrow}
              onChange={(e) => updateDarurat('eyebrow', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Judul Banner</span>
            <input
              type="text"
              value={form.darurat.judul}
              onChange={(e) => updateDarurat('judul', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Telepon Siaga</span>
            <input
              type="text"
              value={form.darurat.teleponSiaga}
              onChange={(e) => updateDarurat('teleponSiaga', e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>WhatsApp Siaga (Format 628...)</span>
            <input
              type="text"
              value={form.darurat.waSiaga}
              onChange={(e) => updateDarurat('waSiaga', e.target.value)}
            />
          </label>
        </div>
        <label className="admin-field">
          <span>Deskripsi Banner Darurat</span>
          <textarea
            rows={2}
            value={form.darurat.deskripsi}
            onChange={(e) => updateDarurat('deskripsi', e.target.value)}
          />
        </label>
      </section>
    </form>
  );
}
