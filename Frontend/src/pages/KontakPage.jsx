import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  Landmark,
  ShieldCheck,
  Clock,
  ArrowDown,
  ArrowRight,
  MapPin,
  MessageSquare,
  Calendar,
  Instagram,
  Facebook,
  Youtube,
  Share2,
} from "lucide-react";
import { api } from "../services/api.js";
import useFetch from "../hooks/useFetch.js";
import AsyncBlock from "../components/common/AsyncBlock.jsx";
import {
  DEFAULT_KONTAK_CONFIG,
  mergeKontakConfig,
  normalizeSafeUrl,
  normalizeTelHref,
  normalizeWaNumber,
} from "../data/kontakConfig.js";

const TOP_ICONS = {
  telepon: Phone,
  email: Mail,
  kantor: Landmark,
};

export default function KontakPage() {
  const state = useFetch(api.getKontakPage);

  return (
    <div className="page kontak-page">
      <div className="container">
        <AsyncBlock state={state} minHeight={640}>
          {(d) => {
            const k = mergeKontakConfig(d?.kontakConfig || d);
            const waClean = normalizeWaNumber(k.sapa.teleponCard.waNumber || k.sapa.teleponCard.nomorUtama);
            const telUtamaHref = normalizeTelHref(k.sapa.teleponCard.nomorUtama);
            const telAlternatifHref = normalizeTelHref(k.sapa.teleponCard.nomorAlternatif);
            const emailUtama = String(k.sapa.emailCard.emailUtama || "").trim();
            const emailAlternatif = String(k.sapa.emailCard.emailAlternatif || "").trim();
            const mapsHref = normalizeSafeUrl(k.balai.mapsHref);
            const mapEmbedUrl = normalizeSafeUrl(k.balai.mapEmbedUrl) || DEFAULT_KONTAK_CONFIG.balai.mapEmbedUrl;
            const telPiketHref = normalizeTelHref(
              k.balai.teleponPiket || k.sapa.teleponCard.nomorAlternatif || k.sapa.teleponCard.nomorUtama
            );
            const waTeleponSiagaClean = normalizeWaNumber(k.darurat.teleponSiaga || k.darurat.waSiaga);
            const waDaruratClean = normalizeWaNumber(k.darurat.waSiaga || k.darurat.teleponSiaga);
            const siagaWaText = encodeURIComponent(
              "Halo Tim Siaga Desa Tambakrigadung, saya ingin menghubungi posko untuk menanyakan informasi atau menyampaikan laporan terkait kondisi di lingkungan desa."
            );
            const daruratWaText = encodeURIComponent(
              "DARURAT: Saya membutuhkan bantuan segera di wilayah Desa Tambakrigadung."
            );
            const socialLinks = [
              { code: "IG", label: "Instagram", url: k.sapa.sosmedCard.instagram, Icon: Instagram },
              { code: "FB", label: "Facebook", url: k.sapa.sosmedCard.facebook, Icon: Facebook },
              { code: "YT", label: "YouTube", url: k.sapa.sosmedCard.youtube, Icon: Youtube },
              { code: "TT", label: "TikTok", url: k.sapa.sosmedCard.tiktok, Icon: Share2 },
            ];

            return (
              <div className="kontak-v2">
                {/* 1. Hero Banner */}
                <section className="kontak-hero" aria-labelledby="kontak-hero-title">
                  <span className="kontak-hero__watermark" aria-hidden="true">KONTAK</span>
                  <div className="kontak-hero__top">
                    <span className="kontak-hero__pill">
                      <span className="kontak-hero__dot" aria-hidden="true" />
                      {k.hero.badge}
                    </span>
                    <nav className="kontak-hero__crumb" aria-label="Breadcrumb">
                      <Link to="/">Beranda</Link>
                      <span>/</span>
                      <span aria-current="page">Kontak &amp; Aspirasi</span>
                    </nav>
                  </div>

                  <div className="kontak-hero__body">
                    <h1 id="kontak-hero-title" className="kontak-hero__title">
                      <span>{k.hero.judulUtama}</span>
                      <em className="kontak-hero__accent">{k.hero.judulAksen}</em>
                    </h1>
                    <p className="kontak-hero__desc">{k.hero.deskripsi}</p>
                  </div>

                  <div className="kontak-hero__foot">
                    <div className="kontak-hero__features">
                      <span>
                        <ShieldCheck size={15} aria-hidden="true" /> {k.hero.fitur1}
                      </span>
                      <span>
                        <Clock size={15} aria-hidden="true" /> {k.hero.fitur2}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-pill btn-pill--white"
                      onClick={() =>
                        document.getElementById("lokasi-balai")?.scrollIntoView({ behavior: "smooth", block: "start" })
                      }
                    >
                      {k.hero.ctaLabel} <ArrowDown size={15} aria-hidden="true" />
                    </button>
                  </div>
                </section>

                {/* 2. 3 Kartu Ringkasan Atas */}
                <section className="kontak-top-grid" aria-label="Ringkasan saluran kontak utama">
                  {k.ringkasan.map((item) => {
                    const Icon = TOP_ICONS[item.key] || Phone;
                    return (
                      <article className="kontak-top-card" key={item.key}>
                        <span className="kontak-top-card__icon">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="kontak-top-card__eyebrow">{item.eyebrow}</span>
                        <h2 className="kontak-top-card__title">{item.judul}</h2>
                        <p className="kontak-top-card__val">{item.nilai}</p>
                        <p className="kontak-top-card__desc">{item.deskripsi}</p>
                      </article>
                    );
                  })}
                </section>

                {/* 3. Section Sapa Pengurus Desa */}
                <section id="saluran-kontak" className="kontak-sapa" aria-labelledby="sapa-heading">
                  <div className="kontak-sapa__head">
                    <span className="kontak-sapa__eyebrow">/ {k.sapa.eyebrow} /</span>
                    <h2 id="sapa-heading" className="text-heading-lg kontak-sapa__title">
                      {k.sapa.judul}
                    </h2>
                    <p className="kontak-sapa__desc">{k.sapa.deskripsi}</p>
                  </div>

                  <div className="kontak-sapa__grid">
                    {/* Card Telepon & WA */}
                    <article className="sapa-card">
                      <div className="sapa-card__top">
                        <span className="sapa-card__icon">
                          <Phone size={18} aria-hidden="true" />
                        </span>
                        <span className="sapa-card__badge">{k.sapa.teleponCard.badge}</span>
                      </div>
                      <span className="sapa-card__eyebrow">{k.sapa.teleponCard.eyebrow}</span>
                      <h3 className="sapa-card__big">
                        {telUtamaHref ? (
                          <a href={telUtamaHref} style={{ color: "inherit", textDecoration: "none" }}>
                            {k.sapa.teleponCard.nomorUtama}
                          </a>
                        ) : (
                          k.sapa.teleponCard.nomorUtama
                        )}
                      </h3>
                      <p className="sapa-card__desc">{k.sapa.teleponCard.deskripsi}</p>
                      <div className="sapa-card__subbox">
                        <span>{k.sapa.teleponCard.labelAlternatif}</span>
                        <strong>
                          {telAlternatifHref ? (
                            <a href={telAlternatifHref} style={{ color: "inherit", textDecoration: "none" }}>
                              {k.sapa.teleponCard.nomorAlternatif}
                            </a>
                          ) : (
                            k.sapa.teleponCard.nomorAlternatif
                          )}
                        </strong>
                      </div>
                      {waClean ? (
                        <a
                          href={`https://wa.me/${waClean}?text=${encodeURIComponent("Halo Pemerintah Desa Tambakrigadung, saya ingin menghubungi layanan warga.")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sapa-card__btn"
                        >
                          <span>{k.sapa.teleponCard.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="sapa-card__btn"
                          style={{ opacity: 0.5, cursor: "not-allowed" }}
                        >
                          <span>{k.sapa.teleponCard.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      )}
                    </article>

                    {/* Card Email */}
                    <article className="sapa-card">
                      <div className="sapa-card__top">
                        <span className="sapa-card__icon">
                          <Mail size={18} aria-hidden="true" />
                        </span>
                        <span className="sapa-card__badge">{k.sapa.emailCard.badge}</span>
                      </div>
                      <span className="sapa-card__eyebrow">{k.sapa.emailCard.eyebrow}</span>
                      <h3 className="sapa-card__big sapa-card__big--email">
                        {emailUtama}
                      </h3>
                      <p className="sapa-card__desc">{k.sapa.emailCard.deskripsi}</p>
                      <div className="sapa-card__subbox">
                        <span>{k.sapa.emailCard.labelAlternatif}</span>
                        <strong>
                          {emailAlternatif && emailAlternatif.includes("@") ? (
                            <a href={`mailto:${emailAlternatif}`} style={{ color: "inherit", textDecoration: "none" }}>
                              {emailAlternatif}
                            </a>
                          ) : (
                            emailAlternatif
                          )}
                        </strong>
                      </div>
                      {emailUtama ? (
                        <a
                          href={`mailto:${emailUtama}?subject=${encodeURIComponent("Permohonan Informasi / Korespondensi Desa Tambakrigadung")}`}
                          className="sapa-card__btn"
                        >
                          <span>{k.sapa.emailCard.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="sapa-card__btn"
                          style={{ opacity: 0.5, cursor: "not-allowed" }}
                        >
                          <span>{k.sapa.emailCard.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      )}
                    </article>

                    {/* Card Sosial Media */}
                    <article className="sapa-card">
                      <div className="sapa-card__top">
                        <span className="sapa-card__icon">
                          <MessageSquare size={18} aria-hidden="true" />
                        </span>
                        <span className="sapa-card__badge">{k.sapa.sosmedCard.badge}</span>
                      </div>
                      <span className="sapa-card__eyebrow">{k.sapa.sosmedCard.eyebrow}</span>
                      <h3 className="sapa-card__big">{k.sapa.sosmedCard.judul}</h3>
                      <p className="sapa-card__desc">{k.sapa.sosmedCard.deskripsi}</p>

                      <div className="sapa-social-grid">
                        {socialLinks.map(({ code, label, url, Icon }) => {
                          const safeHref = normalizeSafeUrl(url);
                          if (!safeHref) {
                            return (
                              <button
                                key={code}
                                type="button"
                                disabled
                                aria-disabled="true"
                                title={`${label} belum diatur`}
                                className="sapa-social-tile"
                                style={{ opacity: 0.45, cursor: "not-allowed" }}
                              >
                                <Icon size={16} aria-hidden="true" />
                                <span>{code}</span>
                              </button>
                            );
                          }
                          return (
                            <a
                              key={code}
                              href={safeHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${label} Resmi`}
                              className="sapa-social-tile"
                            >
                              <Icon size={16} aria-hidden="true" />
                              <span>{code}</span>
                            </a>
                          );
                        })}
                      </div>

                      <p className="sapa-card__handle">
                        Handle Resmi: <strong>{k.sapa.sosmedCard.handle}</strong>
                      </p>
                    </article>
                  </div>
                </section>

                {/* 4. Kantor Balai Desa, Jadwal Pelayanan & Peta */}
                <section id="lokasi-balai" className="kontak-lokasi" aria-labelledby="lokasi-heading">
                  <div className="kontak-lokasi__top">
                    <article className="balai-info-card">
                      <span className="balai-status-pill">
                        <span className="balai-status-pill__dot" aria-hidden="true" />
                        {k.balai.statusBadge}
                      </span>
                      <h2 id="lokasi-heading" className="balai-info-card__title">
                        {k.balai.judul}
                      </h2>
                      <p className="balai-info-card__addr">
                        <MapPin size={15} aria-hidden="true" />
                        <span>{k.balai.alamat}</span>
                      </p>
                      <div className="balai-info-card__actions">
                        {mapsHref ? (
                          <a
                            href={mapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill btn-pill--primary btn-pill--xs"
                          >
                            <MapPin size={14} aria-hidden="true" /> Petunjuk Arah Google Maps
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="btn-pill btn-pill--primary btn-pill--xs"
                            style={{ opacity: 0.5, cursor: "not-allowed" }}
                          >
                            <MapPin size={14} aria-hidden="true" /> Petunjuk Arah Google Maps
                          </button>
                        )}
                        {telPiketHref ? (
                          <a
                            href={telPiketHref}
                            className="btn-pill btn-pill--soft btn-pill--xs"
                          >
                            <Phone size={14} aria-hidden="true" /> Kontak Petugas Piket
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="btn-pill btn-pill--soft btn-pill--xs"
                            style={{ opacity: 0.5, cursor: "not-allowed" }}
                          >
                            <Phone size={14} aria-hidden="true" /> Kontak Petugas Piket
                          </button>
                        )}
                      </div>
                    </article>

                    <article className="jadwal-card">
                      <div className="jadwal-card__head">
                        <span className="jadwal-card__title">
                          <Calendar size={15} aria-hidden="true" /> {k.balai.jadwalTitle}
                        </span>
                        <span className="jadwal-card__tz">{k.balai.zonaWaktu}</span>
                      </div>

                      <div className="jadwal-card__grid">
                        {k.balai.jadwal.map((j) => (
                          <div className="jadwal-tile" key={j.hari}>
                            <span className="jadwal-tile__day">{j.hari}</span>
                            <strong className="jadwal-tile__time">{j.jam}</strong>
                            {j.keterangan ? (
                              <span className="jadwal-tile__note">{j.keterangan}</span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </article>
                  </div>

                  <div className="kontak-map-card">
                    <iframe
                      title="Peta Lokasi Balai Desa Tambakrigadung"
                      src={mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <div className="kontak-map-card__legend">
                      <span>Posisi Kantor: <strong>Balai Desa</strong></span>
                      <span>Wilayah: <strong>Kec. Tikung</strong></span>
                    </div>
                  </div>
                </section>

                {/* 5. Banner Bantuan Mendesak */}
                <section className="kontak-darurat" aria-labelledby="darurat-heading">
                  <span className="kontak-darurat__eyebrow">{k.darurat.eyebrow}</span>
                  <h2 id="darurat-heading" className="text-heading-lg kontak-darurat__title">
                    {k.darurat.judul}
                  </h2>
                  <p className="kontak-darurat__desc">{k.darurat.deskripsi}</p>
                  <div className="kontak-darurat__actions">
                    {waTeleponSiagaClean ? (
                      <a
                        href={`https://wa.me/${waTeleponSiagaClean}?text=${siagaWaText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill btn-pill--primary kontak-darurat__btn-call"
                      >
                        <Phone size={15} aria-hidden="true" /> HUBUNGI SIAGA: {k.darurat.teleponSiaga}
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="btn-pill btn-pill--primary kontak-darurat__btn-call"
                        style={{ opacity: 0.5, cursor: "not-allowed" }}
                      >
                        <Phone size={15} aria-hidden="true" /> HUBUNGI SIAGA: {k.darurat.teleponSiaga || "-"}
                      </button>
                    )}
                    {waDaruratClean ? (
                      <a
                        href={`https://wa.me/${waDaruratClean}?text=${daruratWaText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill kontak-darurat__btn-wa"
                      >
                        <MessageSquare size={15} aria-hidden="true" /> CHAT WHATSAPP DARURAT
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="btn-pill kontak-darurat__btn-wa"
                        style={{ opacity: 0.5, cursor: "not-allowed" }}
                      >
                        <MessageSquare size={15} aria-hidden="true" /> CHAT WHATSAPP DARURAT
                      </button>
                    )}
                  </div>
                </section>
              </div>
            );
          }}
        </AsyncBlock>
      </div>
    </div>
  );
}
