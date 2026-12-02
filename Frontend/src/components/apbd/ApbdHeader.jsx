import { Link } from "react-router-dom";
import { Home, ChevronRight, ArrowLeft } from "lucide-react";

export default function ApbdHeader({ header }) {
  return (
    <header className="apbd-head">
      <div className="detail-topbar">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/"><Home size={14} aria-hidden="true" /> Home</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page">APBD Desa</span>
        </nav>

        <Link to="/" className="detail-back-link">
          <ArrowLeft size={14} aria-hidden="true" /> Kembali ke Beranda
        </Link>
      </div>

      <div className="apbd-head__title-box">
        <h1 className="text-heading-lg">{header.judul}</h1>
        <p>{header.deskripsi}</p>
      </div>
    </header>
  );
}