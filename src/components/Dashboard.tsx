import { Bell, Play, ChevronRight, Home, BookOpen, Trophy, UserCircle, Zap, Code2 } from "lucide-react";
import { menuItems, topics } from "../data/menuData";

type Props = { onNotify: (message: string) => void };

export default function Dashboard({ onNotify }: Props) {
  return (
    <section className="home-page">
      <header className="home-header">
        <div className="profile-avatar">SP<span className="online-dot" /></div>
        <div className="profile-greeting">
          <span className="hello-small">SELAMAT DATANG</span>
          <h1>Halo, Sobat PTI! 👋</h1>
          <span className="level-pill">⭐ Level 4 <i /> 1.250 XP</span>
        </div>
        <button className="bell-button" aria-label="Notifikasi" onClick={() => onNotify("Belum ada notifikasi baru.")}><Bell/><i /></button>
      </header>

      <div className="home-content">
        <section className="mission-banner">
          <div className="mission-text">
            <span className="mission-label">BAB 3 · PEMROGRAMAN DASAR</span>
            <h2>Lanjutkan Misi Belajar!</h2>
            <p>Struktur Kontrol &amp; Flowchart</p>
            <div className="mission-progress-label"><b>Progres Misi</b><strong>75%</strong></div>
            <div className="mission-progress"><span /></div>
            <button onClick={() => onNotify("Misi Struktur Kontrol & Flowchart siap dilanjutkan.")}>Lanjutkan <Play size={14} fill="currentColor"/></button>
          </div>
          <div className="mission-mascot"><Code2 size={30}/><span>✦</span></div>
          <div className="banner-glow" />
        </section>

        <div className="section-title"><h2>Menu Utama</h2><span>4 Fitur Seru</span></div>
        <section className="feature-grid">
          {menuItems.map(({ title, subtitle, icon: Icon, color }) => (
            <button className="feature-card" key={title} onClick={() => onNotify(`Menu ${title} dipilih.`)}>
              <span className={`feature-icon ${color}`}><Icon size={25}/></span>
              <span className="feature-copy"><b>{title}</b><small>{subtitle}</small></span>
              <ChevronRight className="feature-chevron" size={17}/>
            </button>
          ))}
        </section>

        <div className="section-title topic-title"><h2>Jelajah Topik Hari Ini</h2><button onClick={() => onNotify("Semua topik pembelajaran akan segera tersedia.")}>Lihat semua</button></div>
        <section className="topic-stack">
          {topics.map(topic => (
            <button className="topic-card" key={topic.number} onClick={() => onNotify(`Topik ${topic.title} dipilih.`)}>
              <span className="topic-index">{topic.number}</span>
              <span className="topic-main">
                <span className="topic-meta"><b>{topic.category}</b><em>{topic.xp}</em></span>
                <strong>{topic.title}</strong><small>{topic.description}</small>
              </span>
              <span className="topic-arrow"><ChevronRight size={20}/></span>
            </button>
          ))}
        </section>
      </div>

      <nav className="home-nav">
        <button className="selected" onClick={() => onNotify("Kamu berada di Beranda.")}><Home/><span>Beranda</span></button>
        <button onClick={() => onNotify("Menu Belajar dipilih.")}><BookOpen/><span>Belajar</span></button>
        <button onClick={() => onNotify("Menu Misi dipilih.")}><Zap/><span>Misi</span></button>
        <button onClick={() => onNotify("Menu Peringkat dipilih.")}><Trophy/><span>Peringkat</span></button>
        <button onClick={() => onNotify("Menu Profil dipilih.")}><UserCircle/><span>Profil</span></button>
      </nav>
    </section>
  );
}