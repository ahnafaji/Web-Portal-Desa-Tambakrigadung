import { useState } from "react";
import { Phone, Mail, PhoneCall, Link2, ChevronDown } from "lucide-react";
import { api } from "../../services/api.js";
import useFetch from "../../hooks/useFetch.js";
import AsyncBlock from "../common/AsyncBlock.jsx";
import { normalizeTelHref } from "../../data/kontakConfig.js";

export default function Footer() {
  const state = useFetch(api.getKontak);
  const [openKey, setOpenKey] = useState("jelajahi");
  const toggleSection = (key) => setOpenKey((prev) => (prev === key ? null : key));

  return (
    <footer className="footer">
      <div className="container">
        <AsyncBlock state={state} minHeight={120}>
          {(k) => {
            const telHref = normalizeTelHref(k.telepon);
            const emailVal = String(k.email || "").trim();
            const sections = [
              {
                key: "hubungi",
                title: "Hubungi Kami",
                Icon: Phone,
                content: (
                  <>
                    <p className="footer__row">
                      <Phone size={14} aria-hidden="true" />{" "}
                      {telHref ? <a href={telHref}>{k.telepon}</a> : k.telepon}
                    </p>
                    <p className="footer__row">
                      <Mail size={14} aria-hidden="true" />{" "}
                      {emailVal && emailVal.includes("@") ? (
                        <a href={`mailto:${emailVal}`}>{emailVal}</a>
                      ) : (
                        emailVal
                      )}
                    </p>
                  </>
                ),
              },
              {
                key: "pengurus",
                title: "Nomor Telepon Pengurus",
                Icon: PhoneCall,
                content: (
                  <ul className="footer__bullets">
                    {k.nomorPengurus.map((n) => (
                      <li key={n.label}>
                        <a href={n.href}>{n.label}</a>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                key: "jelajahi",
                title: "Jelajahi",
                Icon: Link2,
                content: (
                  <ul className="footer__bullets">
                    {k.jelajahi.map((n) => (
                      <li key={n.label}>
                        <a href={n.href} target="_blank" rel="noopener noreferrer">
                          {n.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ];

            return (
              <div className="footer__grid">
                <div className="footer__brand">
                  <img
                    src={`${import.meta.env.BASE_URL}images/logo-kecamatan.png`}
                    alt=""
                    className="footer__logo"
                  />
                  <div>
                    <h4>{k.nama}</h4>
                    <p>{k.alamat}</p>
                    <p>
                      <strong>Kode Wilayah: {k.kodeWilayah}</strong>
                    </p>
                  </div>
                </div>

                {sections.map(({ key, title, Icon, content }) => {
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className={`footer__section${isOpen ? " is-open" : ""}`}
                    >
                      <button
                        type="button"
                        className="footer__toggle"
                        aria-expanded={isOpen}
                        onClick={() => toggleSection(key)}
                      >
                        <span className="footer__toggle-title">
                          <Icon size={16} className="footer__toggle-icon" aria-hidden="true" />
                          <span>{title}</span>
                        </span>
                        <ChevronDown size={16} className="footer__chevron" aria-hidden="true" />
                      </button>
                      <div className="footer__panel">{content}</div>
                    </div>
                  );
                })}
              </div>
            );
          }}
        </AsyncBlock>
        <p className="footer__copy">
          © Pemerintah Desa Tambakrigadung. Dikembangkan bersama Mahasiswa Manajemen Informatika UNESA Angkatan 2024 (Kelompok 13).
        </p>
      </div>
    </footer>
  );
}
