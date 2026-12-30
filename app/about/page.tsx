import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Tentang Kami | MyDEV - Building Your Future",
  description: "Kenali MyDEV—jasa pembuatan website dan aplikasi web berbasis di Makassar oleh fullstack developer & system analyst berpengalaman sekitar 4 tahun, melayani seluruh Indonesia.",
};

export default function About() {
  return (
    <>
      <Navbar />

      <div className="page-header">
        <div className="wrap">
          <div className="eyebrow">TENTANG KAMI</div>
          <h1>Dikerjakan langsung, rapi, dan transparan</h1>
          <p>MyDEV hadir untuk membantu bisnis, instansi, dan personal memiliki website serta aplikasi web dengan proses yang jelas dari analisis kebutuhan hingga peluncuran.</p>
        </div>
      </div>

      <div className="trust">
        <div className="wrap">
          <div className="trust-item"><div className="num">±4 Tahun</div><div className="lbl">pengalaman fullstack &amp; system analyst</div></div>
          <div className="trust-item"><div className="num">30 Hari</div><div className="lbl">garansi perbaikan bug pasca-rilis</div></div>
          <div className="trust-item"><div className="num">5 Tahap</div><div className="lbl">alur kerja terstruktur &amp; transparan</div></div>
          <div className="trust-item"><div className="num">Penuh</div><div className="lbl">hak milik domain, hosting &amp; aset klien</div></div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="story-grid">
            <div>
              <div className="eyebrow">PROFIL PENDIRI</div>
              <h2>Berurusan langsung dengan yang mengerjakan</h2>
              <p>MyDEV didirikan dan dikelola langsung oleh seorang Fullstack Developer &amp; System Analyst dengan pengalaman sekitar 4 tahun di pengembangan website dan sistem berbasis web.</p>
              <p>Berbasis di Makassar dan melayani klien di seluruh Indonesia secara remote, setiap proyek dikerjakan dengan komunikasi langsung tanpa perantara—mulai dari diskusi kebutuhan, perancangan alur sistem, penulisan kode, hingga pendampingan pasca-rilis.</p>
              <p>Fokusnya sederhana: struktur kode rapi agar mudah dirawat, alur kerja transparan, dan tidak menjanjikan angka yang tidak bisa dibuktikan.</p>
            </div>
            {/* TODO_PENDIRI: Isi nama lengkap pemilik dan ganti slot avatar dengan foto asli (mis. /images/founder.jpg) */}
            <div className="story-visual founder-card">
              <div className="founder-top">
                <div className="founder-avatar" aria-label="Slot foto pendiri MyDEV">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <div className="mission-badge" style={{ marginBottom: "8px" }}>Pendiri MyDEV IT Consultant</div>
                  <h3 className="founder-name">Fullstack Developer &amp; System Analyst</h3>
                  <div className="founder-loc">Makassar, Sulawesi Selatan • ±4 Tahun Pengalaman</div>
                </div>
              </div>
              <p className="founder-quote">&quot;Membantu bisnis, sekolah, dan personal di Indonesia memiliki website dan aplikasi web yang rapi, mudah dikelola, serta jelas kepemilikan asetnya.&quot;</p>
              <div className="founder-tags">
                <span>Fullstack Web</span>
                <span>System Analysis</span>
                <span>Layanan Seluruh Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg-alt)" }}>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">KOMITMEN &amp; PRINSIP</div>
            <h2>Hal tertulis yang kami pegang di setiap proyek</h2>
            <p>Komitmen kerja yang jelas agar hak klien dan ruang lingkup pekerjaan terlindungi sejak awal.</p>
          </div>
          <div className="grid-3">
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></div>
              <h3>Transparan Sejak Awal</h3>
              <p>Ruang lingkup, estimasi jadwal, dan biaya disepakati di awal sebelum pengerjaan dimulai.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></div>
              <h3>Garansi Bug 30 Hari</h3>
              <p>Perbaikan error atau bug pada fitur yang telah dibangun selama 30 hari setelah website resmi aktif.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
              <h3>Revisi Sesuai Kesepakatan</h3>
              <p>Tahap review desain dan pengujian dilakukan bersama klien dengan revisi sesuai paket yang disepakati.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
              <h3>Pendampingan Pasca-Rilis</h3>
              <p>Panduan singkat penggunaan dan pendampingan setelah peluncuran agar website siap dikelola sehari-hari.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M8 12h8M8 8h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
              <h3>Kode Rapi &amp; Terstruktur</h3>
              <p>Struktur sistem disusun bersih dengan analisis alur kerja yang jelas agar mudah dikembangkan di masa depan.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M8 9l-5 5 5 5M16 9l5 5-5 5M13 3L9 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <h3>Hak Milik Penuh Klien</h3>
              <p>Setelah pelunasan, domain, hosting, dan seluruh aset digital website sepenuhnya menjadi milik klien.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="process-alt">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">TEKNOLOGI &amp; KEAHLIAN</div>
            <h2>Stack yang digunakan sesuai kebutuhan proyek</h2>
            <p>Pemilihan teknologi disesuaikan dengan kompleksitas kebutuhan—bukan dipaksakan ke satu alat.</p>
          </div>
          <div className="log">
            <div className="log-item">
              <div className="log-hash">Frontend &amp; Web Modern</div>
              <h3>Next.js, React, TypeScript &amp; Tailwind CSS</h3>
              <p>Digunakan untuk website perusahaan, landing page modern, dan aplikasi web interaktif yang membutuhkan struktur komponen rapi.</p>
            </div>
            <div className="log-item">
              <div className="log-hash">Backend &amp; Basis Data</div>
              <h3>Laravel, Supabase &amp; MySQL</h3>
              <p>Digunakan untuk pengelolaan data, autentikasi pengguna, integrasi formulir, dan sistem informasi atau dashboard custom.</p>
            </div>
            <div className="log-item">
              <div className="log-hash">CMS &amp; Website Profil</div>
              <h3>WordPress</h3>
              <p>Pilihan praktis bagi sekolah atau bisnis yang membutuhkan kemudahan memperbarui artikel, galeri, dan profil secara mandiri.</p>
            </div>
            <div className="log-item">
              <div className="log-hash">System Analysis</div>
              <h3>Perancangan Alur Kerja &amp; Struktur Data</h3>
              <p>Setiap proyek diawali dengan pemetaan kebutuhan pengguna, struktur halaman, dan alur sistem sebelum masuk ke tahap kode.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="cta-band">
          <div className="eyebrow" style={{ justifyContent: "center" }}>MARI BEKERJA SAMA</div>
          <h2>Punya proyek website di kepala Anda?</h2>
          <p>Ceritakan kebutuhan Anda, kami bantu wujudkan dari perencanaan sampai launch.</p>
          <div className="hero-ctas">
            <Link href="/contact" className="btn btn-primary">Hubungi Kami →</Link>
            <Link href="/services" className="btn btn-ghost">Lihat Layanan</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
