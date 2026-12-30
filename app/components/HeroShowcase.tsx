"use client";

import React, { useState } from "react";

export default function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<"company" | "store" | "custom">("company");

  const tabData = {
    company: {
      tag: "Company Profile",
      title: "Tampilan Profesional untuk Bisnis & Instansi Anda",
      desc: "Menampilkan profil usaha, layanan, portofolio, dan kontak secara rapi di desktop maupun HP.",
      stat1: "Responsif",
      stat1Label: "Desktop & Mobile",
      stat2: "SEO Dasar",
      stat2Label: "Struktur Halaman Rapi",
      stat3: "CMS / Admin",
      stat3Label: "Konten Mudah Diubah",
      color: "#1E7FB8",
    },
    store: {
      tag: "E-Commerce & Toko",
      title: "Katalog Produk & Pemesanan Online Terstruktur",
      desc: "Katalog produk, rincian harga yang jelas, dan alur checkout via WhatsApp atau payment gateway.",
      stat1: "Katalog",
      stat1Label: "Produk & Kategori",
      stat2: "Checkout",
      stat2Label: "WhatsApp / Payment",
      stat3: "Terstruktur",
      stat3Label: "Alur Pesanan Jelas",
      color: "#10B981",
    },
    custom: {
      tag: "Web App & Dashboard",
      title: "Sistem Manajemen & Dashboard Sesuai Alur Kerja",
      desc: "Aplikasi web custom yang dirancang untuk kebutuhan operasional, pengelolaan data, dan pelaporan.",
      stat1: "Custom",
      stat1Label: "Sesuai Alur Bisnis",
      stat2: "Terstruktur",
      stat2Label: "Database & Hak Akses",
      stat3: "Terukur",
      stat3Label: "Siap Dikembangkan",
      color: "#6366F1",
    },
  };

  const current = tabData[activeTab];

  return (
    <div className="showcase-container">
      {/* Main Browser Window */}
      <div className="browser-window">
        {/* Browser Top Bar */}
        <div className="browser-bar">
          <div className="browser-controls">
            <span className="dot dot-close"></span>
            <span className="dot dot-min"></span>
            <span className="dot dot-max"></span>
          </div>
          <div className="browser-address">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span>https://contoh-tampilan.id</span>
          </div>
          <div className="browser-status">
            <span className="live-dot"></span>
            <span className="live-text">Pratinjau</span>
          </div>
        </div>

        {/* Browser Content */}
        <div className="browser-content">
          {/* Mockup Header */}
          <div className="mock-nav">
            <div className="mock-brand">
              <span className="mock-logo"></span>
              <span className="mock-name">Contoh Proyek</span>
            </div>
            <div className="mock-tabs">
              <button
                type="button"
                className={`mock-tab-btn ${activeTab === "company" ? "active" : ""}`}
                onClick={() => setActiveTab("company")}
              >
                Company Profile
              </button>
              <button
                type="button"
                className={`mock-tab-btn ${activeTab === "store" ? "active" : ""}`}
                onClick={() => setActiveTab("store")}
              >
                Toko Online
              </button>
              <button
                type="button"
                className={`mock-tab-btn ${activeTab === "custom" ? "active" : ""}`}
                onClick={() => setActiveTab("custom")}
              >
                Web App
              </button>
            </div>
          </div>

          {/* Mockup Hero Card */}
          <div className="mock-hero">
            <span className="mock-pill">{current.tag}</span>
            <h4 className="mock-title">{current.title}</h4>
            <p className="mock-desc">{current.desc}</p>
            <div className="mock-actions">
              <span className="mock-btn-primary">Struktur Halaman</span>
              <span className="mock-btn-secondary">Alur Kerja</span>
            </div>

            {/* Mockup Feature Bar */}
            <div className="mock-stats">
              <div className="mock-stat-item">
                <span className="stat-value">{current.stat1}</span>
                <span className="stat-label">{current.stat1Label}</span>
              </div>
              <div className="mock-stat-divider"></div>
              <div className="mock-stat-item">
                <span className="stat-value">{current.stat2}</span>
                <span className="stat-label">{current.stat2Label}</span>
              </div>
              <div className="mock-stat-divider"></div>
              <div className="mock-stat-item">
                <span className="stat-value">{current.stat3}</span>
                <span className="stat-label">{current.stat3Label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Badge 1: Optimization & SEO */}
      <div className="float-badge float-speed">
        <div className="badge-icon-wrap speed-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
        </div>
        <div>
          <div className="badge-bold">Kecepatan &amp; SEO Dasar</div>
          <div className="badge-sub">Struktur ringan &amp; ramah pencarian</div>
        </div>
      </div>

      {/* Floating Badge 2: Client Ownership */}
      <div className="float-badge float-trust">
        <div className="badge-icon-wrap trust-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        <div>
          <div className="badge-bold">Hak Milik Penuh</div>
          <div className="badge-sub">Domain, hosting &amp; aset milik klien</div>
        </div>
      </div>
    </div>
  );
}
