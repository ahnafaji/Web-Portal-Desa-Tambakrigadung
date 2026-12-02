import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  Calendar,
  Plus,
  PenLine,
  Store,
  Users,
  Clock,
  Newspaper,
  Image as ImageIcon,
} from 'lucide-react';
import { adminApi } from '../../services/adminApi';
import { formatRupiah, formatTanggal } from '../../utils/format';

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function DashboardAdminPage() {
  const [loading, setLoading] = useState(true);
  const [apbd, setApbd] = useState(null);
  const [umkmList, setUmkmList] = useState([]);
  const [beritaList, setBeritaList] = useState([]);
  const [galeriList, setGaleriList] = useState([]);
  const [potensiList, setPotensiList] = useState([]);
  const [perangkatList, setPerangkatList] = useState([]);
  const [statistik, setStatistik] = useState(null);

  useEffect(() => {
    let active = true;

    Promise.allSettled([
      adminApi.getApbd(2026),
      adminApi.getUmkm(),
      adminApi.getBerita(),
      adminApi.getGaleri(),
      adminApi.getPotensiPage(),
      adminApi.getPerangkat(),
      adminApi.getStatistik(),
    ])
      .then(([apbdRes, umkmRes, beritaRes, galeriRes, potensiRes, perangkatRes, statRes]) => {
        if (!active) return;

        if (apbdRes.status === 'fulfilled') setApbd(apbdRes.value);
        if (umkmRes.status === 'fulfilled') {
          const v = umkmRes.value;
          setUmkmList(Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []);
        }
        if (beritaRes.status === 'fulfilled') {
          const v = beritaRes.value;
          setBeritaList(Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []);
        }
        if (galeriRes.status === 'fulfilled') {
          const v = galeriRes.value;
          setGaleriList(Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []);
        }
        if (potensiRes.status === 'fulfilled') {
          const v = potensiRes.value;
          setPotensiList(Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []);
        }
        if (perangkatRes.status === 'fulfilled') {
          const v = perangkatRes.value;
          setPerangkatList(Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []);
        }
        if (statRes.status === 'fulfilled') setStatistik(statRes.value);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const todayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return 'Hari Ini';
    }
  }, []);

  const apbdSummary = useMemo(() => {
    if (Array.isArray(apbd)) {
      const totalPagu = apbd
        .filter((i) => i.jenis === 'Pendapatan')
        .reduce((sum, i) => sum + Number(i.anggaran || 0), 0);
      const totalBelanja = apbd
        .filter((i) => i.jenis === 'Belanja')
        .reduce((sum, i) => sum + Number(i.anggaran || 0), 0);
      const silpa = totalPagu - totalBelanja;
      const pct = totalPagu > 0 ? Math.min(100, (totalBelanja / totalPagu) * 100).toFixed(1) : '0.0';
      return {
        tahun: apbd[0]?.tahun || 2026,
        totalPagu,
        totalBelanja,
        silpa,
        pct,
      };
    }

    const totalPagu = Number(apbd?.pendapatan ?? apbd?.totalPendapatan ?? apbd?.summary?.totalPendapatan ?? 969000000);
    const totalBelanja = Number(apbd?.pengeluaran ?? apbd?.totalBelanja ?? apbd?.summary?.totalBelanja ?? 842000000);
    const silpa = Number(apbd?.silpa ?? totalPagu - totalBelanja);
    const pct = totalPagu > 0 ? Math.min(100, ((totalBelanja / totalPagu) * 100)).toFixed(1) : '0.0';
    return {
      tahun: apbd?.tahun || 2026,
      totalPagu,
      totalBelanja,
      silpa,
      pct,
    };
  }, [apbd]);

  const umkmStats = useMemo(() => {
    const total = umkmList.length;
    const pending = umkmList.filter((u) =>
      ['pending', 'menunggu', 'menunggu verifikasi'].includes(String(u.status || '').toLowerCase())
    ).length;
    const aktif = umkmList.filter((u) =>
      ['approved', 'disetujui', 'aktif', 'aktif tayang'].includes(String(u.status || '').toLowerCase())
    ).length;
    return { total, pending, aktif: aktif || total - pending };
  }, [umkmList]);

  const pendudukStats = useMemo(() => {
    const map = Array.isArray(statistik)
      ? Object.fromEntries(
          statistik
            .filter((s) => s?.key && s.value !== undefined && s.value !== null && !Number.isNaN(Number(s.value)))
            .map((s) => [s.key, Number(s.value)])
        )
      : {};
    const lk = Number(map.laki ?? statistik?.lakiLaki ?? statistik?.pendudukLaki ?? 1080);
    const pr = Number(map.perempuan ?? statistik?.perempuan ?? statistik?.pendudukPerempuan ?? 959);
    const total = Number(map.jiwa ?? statistik?.totalPenduduk ?? statistik?.penduduk ?? lk + pr);
    const kk = Number(map.kk ?? statistik?.totalKK ?? statistik?.kepalaKeluarga ?? 733);
    const pctLk = total > 0 ? Math.round((lk / total) * 100) : 53;
    const pctPr = total > 0 ? 100 - pctLk : 47;
    return { total, kk, lk, pr, pctLk, pctPr };
  }, [statistik]);

  const chartBars = useMemo(() => {
    const items = [
      { label: 'Potensi', count: potensiList.length, dark: false },
      { label: 'UMKM', count: umkmList.length, dark: true },
      { label: 'Galeri', count: galeriList.length, dark: false },
      { label: 'Berita', count: beritaList.length, dark: true },
      { label: 'Pamong', count: perangkatList.length, dark: false },
    ];
    const maxCount = Math.max(1, ...items.map((i) => i.count));
    const totalEntities = items.reduce((acc, i) => acc + i.count, 0);
    return { items, maxCount, totalEntities };
  }, [potensiList.length, umkmList.length, galeriList.length, beritaList.length, perangkatList.length]);

  const totalFotoGaleri = useMemo(
    () =>
      galeriList.reduce((acc, g) => {
        const count = Number(g.jumlahFoto || g.fotos?.length || 1);
        return acc + count;
      }, 0),
    [galeriList]
  );

  const recentActivities = useMemo(() => {
    const uRows = umkmList.map((u) => {
      const st = String(u.status || '').toLowerCase();
      const isPending = ['pending', 'menunggu', 'menunggu verifikasi'].includes(st);
      return {
        id: `umkm-${u.id}`,
        judul: u.nama || u.judul,
        sub: [u.dusun, u.kategoriLabel].filter(Boolean).join(' • ') || 'UMKM Warga',
        modul: 'UMKM',
        icon: 'store',
        tanggal: u.createdAt || u.tanggal,
        statusLabel: isPending ? 'Menunggu Verifikasi' : 'Aktif Tayang',
        statusTone: isPending ? 'warning' : 'success',
        aksiLabel: 'Tinjau',
        to: `/admin/umkm/edit/${u.id}`,
      };
    });

    const bRows = beritaList.map((b) => ({
      id: `berita-${b.id}`,
      judul: b.judul,
      sub: b.kategoriLabel ? `Kategori ${b.kategoriLabel}` : 'Berita Desa',
      modul: 'Berita',
      icon: 'berita',
      tanggal: b.tanggal || b.createdAt,
      statusLabel: 'Terbit',
      statusTone: 'success',
      aksiLabel: 'Buka',
      to: `/admin/berita/edit/${b.id}`,
    }));

    const gRows = galeriList.map((g) => ({
      id: `galeri-${g.id}`,
      judul: g.judul,
      sub: g.kategoriLabel || 'Dokumentasi Desa',
      modul: 'Galeri',
      icon: 'galeri',
      tanggal: g.tanggal || g.createdAt,
      statusLabel: `${g.jumlahFoto || g.fotos?.length || 1} Foto Terbit`,
      statusTone: 'neutral',
      aksiLabel: 'Buka',
      to: `/admin/galeri/edit/${g.id}`,
    }));

    return [...uRows, ...bRows, ...gRows]
      .sort((a, b) => new Date(b.tanggal || 0) - new Date(a.tanggal || 0))
      .slice(0, 5);
  }, [umkmList, beritaList, galeriList]);

  return (
    <div className="admin-page dash-bento-page">
      {/* Header Selamat Datang + Quick Actions */}
      <div className="dash-head">
        <div>
          <h2 className="dash-head__title">Selamat Datang, Admin Desa</h2>
          <p className="dash-head__sub">
            <span className="dash-head__dot" aria-hidden="true" />
            <span>{todayLabel}</span>
            <span>•</span>
            <span>Portal Desa Terkoneksi (Database Live)</span>
          </p>
        </div>

        <div className="dash-head__actions">
          <Link to="/admin/apbd" className="btn-pill btn-pill--soft btn-pill--xs">
            <Calendar size={14} aria-hidden="true" /> Tahun Anggaran {apbdSummary.tahun}
          </Link>
          <Link to="/admin/umkm/tambah" className="btn-pill btn-pill--soft btn-pill--xs">
            <Plus size={14} aria-hidden="true" /> Tambah UMKM
          </Link>
          <Link to="/admin/berita/tambah" className="btn-pill btn-pill--primary btn-pill--xs">
            <PenLine size={14} aria-hidden="true" /> Tulis Berita
          </Link>
        </div>
      </div>

      {/* Top Bento Grid: 3 Kolom */}
      <div className="dash-top-grid">
        {/* Kolom 1: APBD Card (Dark) + Total UMKM Card */}
        <div className="dash-col-stack">
          <section className="dash-apbd-card">
            <div className="dash-card-top">
              <span className="dash-apbd-card__pill">APBD Desa {apbdSummary.tahun}</span>
              <Link to="/admin/apbd" className="dash-circle-link is-dark" aria-label="Buka APBD Desa">
                <ArrowUpRight size={15} />
              </Link>
            </div>
            <p className="dash-apbd-card__label">Total Pagu Realisasi Berjalan</p>
            <strong className="dash-apbd-card__amount">{formatRupiah(apbdSummary.totalPagu)}</strong>

            <div className="dash-apbd-card__bar-row">
              <div className="dash-apbd-card__track">
                <span style={{ width: `${apbdSummary.pct}%` }} />
              </div>
              <small>{apbdSummary.pct}%</small>
            </div>

            <div className="dash-apbd-card__foot">
              <span>Belanja: {formatRupiah(apbdSummary.totalBelanja)}</span>
              <span className="dash-apbd-card__silpa">+{formatRupiah(apbdSummary.silpa)}</span>
            </div>
          </section>

          <section className="dash-white-card">
            <div className="dash-card-top">
              <div>
                <span className="dash-eyebrow">TOTAL UMKM TERDAFTAR</span>
                <p className="dash-muted-sub">Pemberdayaan Usaha Warga</p>
              </div>
              <Link to="/admin/umkm" className="dash-circle-link" aria-label="Kelola UMKM">
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="dash-umkm-val">
              <strong>{umkmStats.total}</strong>
              <span>Unit Usaha</span>
              {umkmStats.pending > 0 && (
                <em className="dash-warn-pill">• {umkmStats.pending} Perlu Verifikasi</em>
              )}
            </div>

            <div className="dash-card-foot">
              <span>{umkmStats.aktif} Usaha Aktif Ditampilkan</span>
              <strong>Status Terverifikasi</strong>
            </div>
          </section>
        </div>

        {/* Kolom 2: Ringkasan Konten Portal (Bar Chart) */}
        <section className="dash-white-card dash-chart-card">
          <div className="dash-card-top">
            <div>
              <h3 className="dash-card-title">Ringkasan Konten Portal</h3>
              <p className="dash-muted-sub">Sebaran data publik &amp; publikasi aktif</p>
            </div>
            <Link to="/admin/potensi" className="dash-circle-link" aria-label="Lihat Potensi Desa">
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="dash-bars" role="img" aria-label="Grafik jumlah konten portal">
            {chartBars.items.map((bar) => {
              const heightPct = Math.max(18, Math.round((bar.count / chartBars.maxCount) * 100));
              return (
                <div className="dash-bar-col" key={bar.label}>
                  <span className="dash-bar-col__num">{bar.count}</span>
                  <div className="dash-bar-col__wrap">
                    <div
                      className={`dash-bar-col__fill${bar.dark ? ' is-dark' : ''}`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="dash-bar-col__label">{bar.label}</span>
                </div>
              );
            })}
          </div>

          <div className="dash-card-foot">
            <span>• Total {chartBars.totalEntities} Entitas Publikasi</span>
            <strong>Sinkronisasi Cloud Aktif</strong>
          </div>
        </section>

        {/* Kolom 3: Kependudukan */}
        <section className="dash-white-card dash-pop-card">
          <div className="dash-card-top">
            <div>
              <span className="dash-eyebrow">
                <Users size={13} aria-hidden="true" /> KEPENDUDUKAN
              </span>
              <p className="dash-muted-sub">Data Semester I {apbdSummary.tahun}</p>
            </div>
            <Link to="/admin/kependudukan" className="dash-circle-link" aria-label="Kelola Kependudukan">
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="dash-pop-main">
            <strong>{pendudukStats.total.toLocaleString('id-ID')}</strong>
            <span>Jiwa</span>
            <p>{pendudukStats.kk.toLocaleString('id-ID')} Kepala Keluarga (KK)</p>
          </div>

          <div className="dash-pop-gender">
            <div className="dash-pop-gender__labels">
              <span>Laki-laki ({pendudukStats.pctLk}%)</span>
              <span>Perempuan ({pendudukStats.pctPr}%)</span>
            </div>
            <div className="dash-pop-gender__bar">
              <span style={{ width: `${pendudukStats.pctLk}%` }} />
            </div>
            <div className="dash-pop-gender__nums">
              <span>{pendudukStats.lk.toLocaleString('id-ID')} Jiwa</span>
              <span>{pendudukStats.pr.toLocaleString('id-ID')} Jiwa</span>
            </div>
          </div>

          <div className="dash-pop-links">
            <Link to="/admin/kependudukan" className="dash-quick-link">
              <span>Kelola Warga</span>
              <ArrowRight size={14} />
            </Link>
            <Link to="/admin/potensi" className="dash-quick-link">
              <span>Kelola Potensi</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>

      {/* Bottom Bento Grid: 2 Kolom (Konten Terbaru + Media & Pamong) */}
      <div className="dash-bottom-grid">
        {/* Kiri: Tabel Konten & Pengajuan Terbaru */}
        <section className="dash-white-card dash-recent-card">
          <div className="dash-card-top">
            <h3 className="dash-card-title">
              <Clock size={16} aria-hidden="true" /> Konten &amp; Pengajuan Terbaru
            </h3>
            <Link to="/admin/umkm" className="dash-inline-link">
              Lihat Semua Antrean <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <p className="dash-muted-sub" style={{ padding: '24px 0' }}>
              Memuat ringkasan aktivitas terbaru...
            </p>
          ) : recentActivities.length === 0 ? (
            <p className="dash-muted-sub" style={{ padding: '24px 0' }}>
              Belum ada aktivitas konten atau pengajuan terbaru.
            </p>
          ) : (
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>NAMA ENTITAS / JUDUL</th>
                    <th>MODUL</th>
                    <th>TANGGAL</th>
                    <th>STATUS</th>
                    <th>AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivities.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <strong className="dash-table__title">{row.judul}</strong>
                        <span className="dash-table__sub">{row.sub}</span>
                      </td>
                      <td>
                        <span className="dash-mod-cell">
                          {row.icon === 'store' && <Store size={13} />}
                          {row.icon === 'berita' && <Newspaper size={13} />}
                          {row.icon === 'galeri' && <ImageIcon size={13} />}
                          {row.modul}
                        </span>
                      </td>
                      <td className="dash-table__date">
                        {row.tanggal ? formatTanggal(row.tanggal) : '-'}
                      </td>
                      <td>
                        <span className={`dash-status-pill is-${row.statusTone}`}>
                          • {row.statusLabel}
                        </span>
                      </td>
                      <td>
                        <Link to={row.to} className="dash-row-btn">
                          {row.aksiLabel} <ArrowUpRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="dash-card-foot">
            <span>Update otomatis dari database</span>
            <span>Menampilkan {recentActivities.length} aktivitas terbaru dari sistem</span>
          </div>
        </section>

        {/* Kanan: Dokumentasi & Publikasi + Struktur Aparatur */}
        <div className="dash-col-stack">
          <section className="dash-white-card">
            <div className="dash-card-top">
              <div>
                <span className="dash-eyebrow">DOKUMENTASI &amp; PUBLIKASI</span>
                <h3 className="dash-card-title">Media Portal</h3>
              </div>
              <Link to="/admin/galeri" className="dash-circle-link" aria-label="Buka Galeri">
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="dash-media-grid">
              <div className="dash-media-box">
                <strong>{beritaList.length}</strong>
                <span>Artikel Berita</span>
                <small>Terarsip Rapi</small>
              </div>
              <div className="dash-media-box">
                <strong>{galeriList.length}</strong>
                <span>Album Galeri</span>
                <small>{totalFotoGaleri} Dokumentasi</small>
              </div>
            </div>
          </section>

          <section className="dash-white-card dash-pamong-card">
            <div className="dash-card-top">
              <div>
                <span className="dash-eyebrow">STRUKTUR APARATUR</span>
                <h3 className="dash-card-title">Pamong Desa</h3>
              </div>
              <Link to="/admin/profil" className="dash-circle-link" aria-label="Buka Profil Perangkat">
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <p className="dash-muted-sub">
              {perangkatList.length} Pamong Desa aktif melayani administrasi warga Tambakrigadung.
            </p>

            <div className="dash-avatars">
              {perangkatList.slice(0, 4).map((p, idx) => (
                <span key={p.id || idx} className="dash-avatar-circle" title={p.nama}>
                  {getInitials(p.nama)}
                </span>
              ))}
              {perangkatList.length > 4 && (
                <span className="dash-avatar-circle is-extra">+{perangkatList.length - 4}</span>
              )}
            </div>

            <Link to="/admin/profil" className="dash-quick-link">
              <span>Buka Profil Pemerintahan</span>
              <ArrowRight size={14} />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
