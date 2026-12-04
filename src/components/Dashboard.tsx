import { useState } from "react";
import { Bell, Play, ChevronRight, Home, BookOpen, Trophy, UserCircle, Zap, Code2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { menuItems, topics } from "../data/menuData";
import { lessons } from "../data/lessonData";

type Props = { onNotify: (message: string) => void };
type View = { title: string; kind: "home" | "library" | "quiz" | "lab" | "rank" | "profile" | "topic" | "mission" };

export default function Dashboard({ onNotify }: Props) {
  const [view, setView] = useState<View>({ title: "Beranda", kind: "home" });
  const [answer, setAnswer] = useState<number | null>(null);
  const [earnedOnAnswer, setEarnedOnAnswer] = useState(false);
  const [xp, setXp] = useState(() => Number(window.localStorage.getItem("dolan-pti-xp")) || 1250);
  const [quizRewarded, setQuizRewarded] = useState(() => window.localStorage.getItem("dolan-pti-quiz-reward") === "yes");
  const [code, setCode] = useState('print("Halo, Sobat PTI!")');
  const [ranCode, setRanCode] = useState(false);
  const open = (title: string, kind: View["kind"]) => { setAnswer(null); setEarnedOnAnswer(false); setView({ title, kind }); };
  const goHome = () => open("Beranda", "home");

  const featureView = () => {
    if (view.kind === "home") return null;
    if (view.kind === "library") return <div className="lesson-library"><p className="library-intro">Pilih topik untuk mulai belajar. Setiap materi dilengkapi penjelasan dan latihan singkat.</p>{lessons.map((lesson, index) => <button className="lesson-tile" key={lesson.title} onClick={() => open(lesson.title, "topic")}><span className="lesson-number">0{index + 1}</span><span><b>{lesson.title}</b><small>{lesson.category} · {lesson.duration}</small></span><ChevronRight size={19}/></button>)}</div>;
    if (view.kind === "quiz") return <div className="feature-panel">
      <span className="panel-kicker">KUIS · LOGIKA DASAR</span><h2>Urutan langkah untuk menyelesaikan masalah disebut...</h2>
      <div className="answer-list">{["Algoritma", "Perangkat keras", "Jaringan"].map((item, i) => <button key={item} className={`answer-option ${answer === i ? (i === 0 ? "correct" : "incorrect") : ""}`} onClick={() => { setAnswer(i); const earned = i === 0 && !quizRewarded; setEarnedOnAnswer(earned); if (earned) { const next = xp + 100; setXp(next); window.localStorage.setItem("dolan-pti-xp", String(next)); window.localStorage.setItem("dolan-pti-quiz-reward", "yes"); setQuizRewarded(true); } }}>{item}{answer === i && (i === 0 ? <CheckCircle2 size={18}/> : "")}</button>)}</div>
      {answer !== null && <p className={`answer-feedback ${answer === 0 ? "good" : "try-again"}`}>{answer === 0 ? `Benar! Algoritma adalah langkah sistematis untuk memecahkan masalah.${earnedOnAnswer ? " +100 XP ditambahkan!" : " XP untuk kuis ini sudah kamu dapatkan."}` : "Belum tepat. Coba pilih lagi!"}</p>}
    </div>;
    if (view.kind === "lab") return <div className="feature-panel"><span className="panel-kicker">LAB PRAKTIK · PYTHON</span><h2>Coba jalankan kode pertamamu</h2><p>Edit teks di bawah, lalu tekan Jalankan.</p><textarea className="code-editor" aria-label="Editor kode" value={code} onChange={e => { setCode(e.target.value); setRanCode(false); }} /><button className="panel-action" onClick={() => setRanCode(true)}><Play size={16}/> Jalankan kode</button>{ranCode && <div className="code-output"><b>Output</b><br/>{(code.match(/print\(["'](.*?)["']\)/)?.[1] || "Kode dijalankan. Coba gunakan print(\"pesan\") untuk menampilkan teks.")}</div>}</div>;
    if (view.kind === "topic" || view.kind === "mission") {
      const lesson = lessons.find(item => item.title === view.title) ?? lessons[0];
      return <article className="feature-panel lesson-content"><div className="lesson-byline"><span className="panel-kicker">{lesson.category.toUpperCase()}</span><span>{lesson.duration}</span></div><p className="lesson-intro">{lesson.intro}</p>{lesson.sections.map(section => <section className="lesson-section" key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p>{section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}</section>)}<section className="practice-card"><b>Latihan singkat</b><p>{lesson.practice}</p></section><button className="panel-action" onClick={() => onNotify(`Materi ${lesson.title} selesai dibaca. Hebat, lanjutkan belajar!`)}><CheckCircle2 size={16}/> Tandai selesai</button></article>;
    }
    if (view.kind === "rank") return <div className="feature-panel"><span className="panel-kicker">PERINGKAT KELAS</span><h2>Para penjelajah minggu ini</h2><div className="rank-row"><b>🥇</b><span>Nadia</span><strong>2.400 XP</strong></div><div className="rank-row"><b>🥈</b><span>Raka</span><strong>1.800 XP</strong></div><div className="rank-row mine"><b>⭐</b><span>Sobat PTI (Kamu)</span><strong>1.250 XP</strong></div><div className="rank-row"><b>🥉</b><span>Fajar</span><strong>950 XP</strong></div></div>;
    return <div className="feature-panel"><span className="panel-kicker">PROFIL PELAJAR</span><h2>Sobat PTI</h2><p>Terus belajar dan kumpulkan XP untuk membuka level berikutnya.</p><div className="profile-stats"><span><b>4</b>Level</span><span><b>{xp.toLocaleString("id-ID")}</b>Total XP</span><span><b>3</b>Topik</span></div><button className="panel-action" onClick={() => onNotify("Progres belajarmu tersimpan di perangkat ini.")}><CheckCircle2 size={16}/> Lihat progres</button></div>;
  };

  return (
    <section className="home-page">
      <header className="home-header">
        <div className="profile-avatar">SP<span className="online-dot" /></div>
        <div className="profile-greeting"><span className="hello-small">SELAMAT DATANG</span><h1>Halo, Sobat PTI! 👋</h1><span className="level-pill">⭐ Level 4 <i /> {xp.toLocaleString("id-ID")} XP</span></div>
        <button className="bell-button" aria-label="Notifikasi" onClick={() => onNotify("Belum ada notifikasi baru.")}><Bell/><i /></button>
      </header>

      <div className="home-content">
        {view.kind === "home" ? <>
          <section className="mission-banner"><div className="mission-text"><span className="mission-label">BAB 3 · PEMROGRAMAN DASAR</span><h2>Lanjutkan Misi Belajar!</h2><p>Struktur Kontrol &amp; Flowchart</p><div className="mission-progress-label"><b>Progres Misi</b><strong>75%</strong></div><div className="mission-progress"><span /></div><button onClick={() => open("Struktur Kontrol & Flowchart", "mission")}>Lanjutkan <Play size={14} fill="currentColor"/></button></div><div className="mission-mascot"><Code2 size={30}/><span>✦</span></div><div className="banner-glow" /></section>
          <div className="section-title"><h2>Menu Utama</h2><span>4 Fitur Seru</span></div>
          <section className="feature-grid">{menuItems.map(({ title, subtitle, icon: Icon, color }, i) => <button className="feature-card" key={title} onClick={() => open(title, (["library", "quiz", "lab", "rank"] as const)[i])}><span className={`feature-icon ${color}`}><Icon size={25}/></span><span className="feature-copy"><b>{title}</b><small>{subtitle}</small></span><ChevronRight className="feature-chevron" size={17}/></button>)}</section>
          <div className="section-title topic-title"><h2>Jelajah Topik Hari Ini</h2><button onClick={() => open("Materi Seru", "library")}>Lihat semua</button></div>
          <section className="topic-stack">{topics.map(topic => <button className="topic-card" key={topic.number} onClick={() => open(topic.title, "topic")}><span className="topic-index">{topic.number}</span><span className="topic-main"><span className="topic-meta"><b>{topic.category}</b><em>{topic.xp}</em></span><strong>{topic.title}</strong><small>{topic.description}</small></span><span className="topic-arrow"><ChevronRight size={20}/></span></button>)}</section>
        </> : <section className="feature-screen"><button className="back-button" onClick={goHome}><ArrowLeft size={18}/> Kembali ke Beranda</button><h1>{view.title}</h1>{featureView()}</section>}
      </div>

      <nav className="home-nav">
        <button className={view.kind === "home" ? "selected" : ""} onClick={goHome}><Home/><span>Beranda</span></button>
        <button className={view.kind === "library" || view.kind === "topic" ? "selected" : ""} onClick={() => open("Materi Seru", "library")}><BookOpen/><span>Belajar</span></button>
        <button className={view.kind === "quiz" || view.kind === "mission" ? "selected" : ""} onClick={() => open("Kuis & Misi", "quiz")}><Zap/><span>Misi</span></button>
        <button className={view.kind === "rank" ? "selected" : ""} onClick={() => open("Peringkat", "rank")}><Trophy/><span>Peringkat</span></button>
        <button className={view.kind === "profile" ? "selected" : ""} onClick={() => open("Profil", "profile")}><UserCircle/><span>Profil</span></button>
      </nav>
    </section>
  );
}
