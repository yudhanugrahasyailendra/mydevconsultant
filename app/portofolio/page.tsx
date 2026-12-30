import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Portofolio | MyDEV - Building Your Future",
  description: "Kumpulan proyek website yang sudah dibangun MyDEV—dari landing page, company profile, toko online, sampai web app custom.",
};

export default function Portofolio() {
  return (
    <>
      <Navbar />

      <div className="page-header">
        <div className="wrap">
          <div className="eyebrow">PORTOFOLIO</div>
          <h1>Proyek yang sudah kami bangun</h1>
          <p>Sebagian pekerjaan MyDEV untuk klien di Makassar dan berbagai kota lain—mulai dari landing page sederhana sampai sistem web custom.</p>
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
          <div className="section-head">
            <div className="eyebrow">PORTOFOLIO PROYEK</div>
            <h2>Proyek yang telah dikerjakan</h2>
            <p>Daftar website yang sudah dibangun beserta fokus pengerjaan pada masing-masing proyek.</p>
          </div>
          <div className="port-grid">
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#5FC1F0,#1E7FB8)" }}>
                <div className="browser-dots"><span></span><span></span><span></span></div>
                <Image src="/images/portofolio/Center Coconut.jpg" alt="Center Coconut" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="port-info">
                <div className="tag">COMPANY PROFILE</div>
                <h3>Center Coconut</h3>
                <p>Membangun website company profile dan katalog produk kopra putih Toraja dengan tampilan responsif serta pengelolaan konten melalui CMS.</p>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  <span className="tech-badge">WordPress</span>
                  <span className="tech-badge">MySQL</span>
                </div>
              </div>
            </div>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#0D1117,#3D444D)" }}>
                <div className="browser-dots"><span></span><span></span><span></span></div>
                <Image src="/images/portofolio/MAN Bindu.jpg" alt="Madrasah Aliyah Bindu" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="port-info">
                <div className="tag">WEBSITE SEKOLAH</div>
                <h3>Madrasah Aliyah Bindu</h3>
                <p>Membangun website profil sekolah berbasis WordPress mencakup halaman profil, informasi akademik, kegiatan, dan fasilitas sekolah.</p>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  <span className="tech-badge">WordPress</span>
                  <span className="tech-badge">MySQL</span>
                </div>
              </div>
            </div>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#9ECE6A,#1E7FB8)" }}>
                <div className="browser-dots"><span></span><span></span><span></span></div>
                <Image src="/images/portofolio/SMPN 1 Tinggimoncong.jpg" alt="SMP Negeri 1 Tinggimocong" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="port-info">
                <div className="tag">WEBSITE SEKOLAH</div>
                <h3>SMP Negeri 1 Tinggimocong</h3>
                <p>Membangun website profil sekolah dengan struktur informasi akademik, berita kegiatan, profil fasilitas, dan penyesuaian tampilan mobile.</p>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  <span className="tech-badge">WordPress</span>
                  <span className="tech-badge">MySQL</span>
                </div>
              </div>
            </div>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#F0B15F,#C8791E)" }}>
                <div className="browser-dots"><span></span><span></span><span></span></div>
                <Image src="/images/portofolio/Me Record Studio.png" alt="ME Record Studio" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="port-info">
                <div className="tag">COMPANY PROFILE</div>
                <h3>ME Record Studio</h3>
                <p>Membangun website profil studio dengan penyusunan halaman layanan, daftar karya audio/musik, dan alur kontak pemesanan.</p>
              </div>
            </div>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#D18FE0,#7A3FA0)" }}>
                <div className="browser-dots"><span></span><span></span><span></span></div>
                <Image src="/images/portofolio/Wisata Malino.png" alt="Wisata Malino" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="port-info">
                <div className="tag">PORTAL WISATA</div>
                <h3>Wisata Malino</h3>
                <p>Membangun portal informasi pariwisata untuk destinasi Malino yang memuat direktori lokasi wisata dan panduan informasi pengunjung.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="cta-band">
          <div className="eyebrow" style={{ justifyContent: "center" }}>&lt;/&gt; PROYEK BERIKUTNYA</div>
          <h2>Ingin website Anda ada di sini?</h2>
          <p>Ceritakan kebutuhan Anda, kami bantu wujudkan dari perencanaan sampai launch.</p>
          <div className="hero-ctas">
            <Link href="/contact" className="btn btn-primary">Mulai Proyek Anda →</Link>
            <Link href="/services" className="btn btn-ghost">Lihat Layanan</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
