import HeroShowcase from "../components/HeroShowcase";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Website Profesional & Modern<br />untuk <span className="accent">Pertumbuhan Bisnis</span></h1>
            <p className="lead">MyDEV membantu bisnis, sekolah, dan personal di Makassar—serta seluruh Indonesia—membangun website yang rapi, responsif, dan dioptimalkan untuk kecepatan akses serta SEO dasar. Mulai dari landing page hingga aplikasi web custom.</p>
            <div className="hero-ctas">
              <Link href="/contact" className="btn btn-primary">Mulai Proyek Anda →</Link>
              <Link href="/portofolio" className="btn btn-ghost">Lihat Portofolio</Link>
            </div>
            <div className="hero-meta">
              <span><i className="dot"></i> Dibalas pada Jam Kerja</span>
              <span><i className="dot"></i> Basis Makassar, Layanan Seluruh Indonesia</span>
              <span><i className="dot"></i> Garansi Bug 30 Hari &amp; Pendampingan</span>
            </div>
          </div>
          <div className="stage">
            <HeroShowcase />
          </div>
        </div>
      </section>

      <div className="trust">
        <div className="wrap">
          <div className="trust-item">
            <div className="num">±4 Tahun</div>
            <div className="lbl">pengalaman fullstack &amp; system analyst</div>
          </div>
          <div className="trust-item">
            <div className="num">30 Hari</div>
            <div className="lbl">garansi perbaikan bug pasca-rilis</div>
          </div>
          <div className="trust-item">
            <div className="num">5 Tahap</div>
            <div className="lbl">alur kerja terstruktur &amp; transparan</div>
          </div>
          <div className="trust-item">
            <div className="num">Penuh</div>
            <div className="lbl">hak milik domain, hosting &amp; aset klien</div>
          </div>
        </div>
      </div>

      <section id="layanan">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">LAYANAN KAMI</div>
            <h2>Satu mitra kerja, kebutuhan web terstruktur</h2>
            <p>Mulai dari halaman promosi sederhana sampai sistem custom—dikerjakan langsung dari tahap analisis sistem hingga peluncuran.</p>
          </div>
          <div className="grid-3">
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></div>
              <h3>Landing Page</h3>
              <p>Satu halaman fokus untuk kampanye, produk, atau profil personal. Struktur ringkas, rapi, dan responsif di berbagai layar.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 21V9l8-6 8 6v12h-5v-7H9v7H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></div>
              <h3>Company Profile</h3>
              <p>Website resmi bisnis atau instansi Anda—profil, layanan, portofolio, dan kontak—yang jelas dan mudah diakses.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 6h18l-2 12H5L3 6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="9" cy="21" r="1" fill="currentColor" /><circle cx="17" cy="21" r="1" fill="currentColor" /></svg></div>
              <h3>Toko Online</h3>
              <p>Sistem jual-beli dengan katalog produk, keranjang, dan alur pemesanan yang terhubung ke WhatsApp atau payment gateway.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M8 9l-5 5 5 5M16 9l5 5-5 5M13 3L9 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <h3>Web App Custom</h3>
              <p>Sistem internal, dashboard, atau aplikasi khusus sesuai alur kerja bisnis Anda—dibangun dari nol.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M8 12h8M8 8h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
              <h3>Redesign &amp; UI/UX</h3>
              <p>Website lama terasa kaku? Kami perbarui tampilan dan alurnya tanpa mengganggu isi yang sudah berjalan.</p>
            </div>
            <div className="svc-card">
              <div className="svc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
              <h3>Maintenance &amp; SEO</h3>
              <p>Pemeliharaan rutin, pembaruan keamanan, serta optimasi struktur halaman untuk kecepatan akses dan SEO dasar.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="proses" className="process-alt">
        <div className="wrap">
          <div className="section-head text-center" style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
            <div className="eyebrow" style={{ justifyContent: "center" }}>ALUR KERJA KAMI</div>
            <h2>5 Langkah Terstruktur Menuju Peluncuran Website Anda</h2>
            <p>Alur kerja yang jelas dan transparan di setiap tahap, sehingga perkembangan proyek mudah Anda pantau.</p>
          </div>
          <div className="commit-grid">
            <div className="commit-card">
              <div className="commit-header">
                <span className="commit-hash">Tahap 01</span>
                <span className="commit-tag">Discovery</span>
              </div>
              <h3>Konsultasi &amp; Riset</h3>
              <p>Kami mendalami tujuan bisnis, target pengunjung, dan referensi yang Anda sukai lewat diskusi terarah.</p>
            </div>
            <div className="commit-card">
              <div className="commit-header">
                <span className="commit-hash">Tahap 02</span>
                <span className="commit-tag">UI/UX Design</span>
              </div>
              <h3>Wireframe &amp; Desain</h3>
              <p>Susunan tata letak dan desain visual interaktif disiapkan untuk Anda review sebelum tahap produksi dimulai.</p>
            </div>
            <div className="commit-card">
              <div className="commit-header">
                <span className="commit-hash">Tahap 03</span>
                <span className="commit-tag">Development</span>
              </div>
              <h3>Pengerjaan &amp; Integrasi</h3>
              <p>Desain diwujudkan menjadi website utuh yang dioptimalkan untuk kecepatan akses, keamanan dasar, dan tampilan responsif di berbagai perangkat.</p>
            </div>
            <div className="commit-card">
              <div className="commit-header">
                <span className="commit-hash">Tahap 04</span>
                <span className="commit-tag">Quality Check</span>
              </div>
              <h3>Testing &amp; Penyempurnaan</h3>
              <p>Pengujian lintas perangkat dan browser, lalu disempurnakan sesuai masukan dan revisi yang disepakati.</p>
            </div>
            <div className="commit-card">
              <div className="commit-header">
                <span className="commit-hash">Tahap 05</span>
                <span className="commit-tag">Go-Live</span>
              </div>
              <h3>Peluncuran &amp; Support</h3>
              <p>Website resmi aktif di domain Anda, dilengkapi panduan pengelolaan, pendampingan pasca-peluncuran, dan garansi bug 30 hari.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="portofolio" style={{ background: "var(--bg-alt)" }}>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Portofolio</div>
            <h2>Proyek yang sudah kami kerjakan</h2>
            <p>Beberapa website nyata yang telah dibangun beserta fokus pengerjaan di tiap proyek.</p>
          </div>
          <div className="port-grid" style={{ marginBottom: "28px" }}>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#5FC1F0,#1E7FB8)" }}>
                <Image src="/images/portofolio/Center Coconut.jpg" alt="Center Coconut" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
                <div className="browser-dots"><span></span><span></span><span></span></div>
              </div>
              <div className="port-info">
                <div className="tag">Company Profile</div>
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
                <Image src="/images/portofolio/MAN Bindu.jpg" alt="Madrasah Aliyah Bindu" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
                <div className="browser-dots"><span></span><span></span><span></span></div>
              </div>
              <div className="port-info">
                <div className="tag">School Profile</div>
                <h3>Madrasah Aliyah Bindu</h3>
                <p>Membangun website profil sekolah berbasis WordPress mencakup halaman informasi akademik, kegiatan, fasilitas, dan pengelolaan konten.</p>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  <span className="tech-badge">WordPress</span>
                  <span className="tech-badge">MySQL</span>
                </div>
              </div>
            </div>
            <div className="port-card">
              <div className="port-thumb" style={{ background: "linear-gradient(135deg,#9ECE6A,#1E7FB8)" }}>
                <Image src="/images/portofolio/SMPN 1 Tinggimoncong.jpg" alt="SMP Negeri 1 Tinggimocong" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
                <div className="browser-dots"><span></span><span></span><span></span></div>
              </div>
              <div className="port-info">
                <div className="tag">School Profile</div>
                <h3>SMP Negeri 1 Tinggimocong</h3>
                <p>Membangun website profil sekolah dengan struktur informasi akademik, berita kegiatan, profil fasilitas, dan penyesuaian tampilan mobile.</p>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  <span className="tech-badge">WordPress</span>
                  <span className="tech-badge">MySQL</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/portofolio" className="btn btn-ghost">Lihat Semua Portofolio →</Link>
          </div>
        </div>
      </section>

      <section id="komitmen">
        <div className="wrap">
          <div className="story-grid" style={{ alignItems: "start" }}>
            <div>
              <div className="eyebrow">KOMITMEN &amp; PENDIRI</div>
              <h2>Dikerjakan langsung dengan komitmen tertulis yang jelas</h2>
              <p>Proyek ditangani langsung oleh pendiri MyDEV—Fullstack Developer &amp; System Analyst dengan pengalaman sekitar 4 tahun, berbasis di Makassar dan melayani seluruh Indonesia.</p>
              <p>Setiap kerja sama dilengkapi kesepakatan ruang lingkup tertulis, bukan janji angka pemasaran.</p>
              <div className="tech-stack" style={{ marginTop: "20px", marginBottom: "24px" }}>
                <span className="tech-badge">Next.js</span>
                <span className="tech-badge">React</span>
                <span className="tech-badge">TypeScript</span>
                <span className="tech-badge">Laravel</span>
                <span className="tech-badge">Supabase</span>
                <span className="tech-badge">WordPress</span>
                <span className="tech-badge">MySQL</span>
              </div>
              <Link href="/about" className="btn btn-ghost">Kenali Pendiri &amp; Cara Kerja →</Link>
            </div>
            <div className="commitment-list">
              <div className="commitment-item">
                <h3>Garansi Perbaikan Bug 30 Hari</h3>
                <p>Perbaikan error atau bug pada fitur yang telah dibangun selama 30 hari setelah website resmi aktif.</p>
              </div>
              <div className="commitment-item">
                <h3>Revisi Sesuai Kesepakatan Paket</h3>
                <p>Revisi desain dan penyempurnaan pengujian mengikuti batas serta alur yang disepakati sejak awal.</p>
              </div>
              <div className="commitment-item">
                <h3>Hak Milik Penuh Aset Digital</h3>
                <p>Setelah pelunasan, domain, hosting, dan aset website sepenuhnya menjadi milik klien.</p>
              </div>
              <div className="commitment-item">
                <h3>Pendampingan Setelah Peluncuran</h3>
                <p>Panduan pengelolaan dan pendampingan pasca-peluncuran agar website siap digunakan oleh tim Anda.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
