import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

const KATEGORI_LABEL_MAP = {
  wisata: "Wisata",
  "Wisata Alam & Budaya": "Wisata",
  peternakan: "Peternakan",
  "Peternakan Terintegrasi": "Peternakan",
};

// Breadcrumb, judul halaman, dan filter kategori.
export default function PotensiHeader({ header, kategori, aktif, onPilih }) {
  const tabs = [
    { key: "semua", label: "Semua Potensi" },
    ...kategori.map((k) => ({ ...k, label: KATEGORI_LABEL_MAP[k.key] || KATEGORI_LABEL_MAP[k.label] || k.label })),
  ];
  return (
    <header className="potensi-head">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/"><Home size={14} aria-hidden="true" /> Beranda</Link>
        <ChevronRight size={12} aria-hidden="true" />
        <span aria-current="page">Potensi Desa</span>
      </nav>

      <div className="potensi-head__top">
        <div>
          <h1 className="text-heading-lg potensi-head__title">{header.judul}</h1>
          <p className="potensi-head__desc">{header.deskripsi}</p>
        </div>
      </div>

      <div className="chips" role="tablist" aria-label="Filter kategori potensi">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={aktif === t.key} className={`chip${aktif === t.key ? " is-active" : ""}`} onClick={() => onPilih(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
    </header>
  );
}
