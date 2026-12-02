import { ArrowRight, BookOpen, Code2, Gamepad2, Sparkles, Trophy } from "lucide-react";
import { Robot } from "./SplashScreen";

type Props = { onStart: () => void };

export default function WelcomeScreen({ onStart }: Props) {
  return (
    <section className="full-screen welcome-page">
      <div className="welcome-topline"><span className="mini-brand">DOLAN <b>PTI</b></span><span className="welcome-chip"><Sparkles size={14}/> EdTech Siswa PTI</span></div>
      <div className="welcome-art">
        <div className="art-ring ring-a" /><div className="art-ring ring-b" />
        <div className="floating-icon book-float"><BookOpen /></div>
        <div className="floating-icon code-float"><Code2 /></div>
        <div className="floating-icon trophy-float"><Trophy /></div>
        <div className="welcome-robot"><Robot large /></div>
        <div className="art-ground" />
      </div>
      <div className="welcome-copy">
        <span className="eyebrow">HALO, SOBAT PTI! 👋</span>
        <h1>Belajar Teknologi Jadi <span>Petualangan!</span></h1>
        <p>Jelajahi dunia coding, logika, jaringan, dan desain digital lewat misi-misi seru.</p>
        <div className="welcome-benefits">
          <span><Gamepad2 /> Main sambil belajar</span>
          <span><Trophy /> Kumpulkan XP &amp; badge</span>
        </div>
        <button className="start-button" onClick={onStart}>Mulai Petualangan <ArrowRight size={20}/></button>
        <small className="welcome-note">Siap jadi Sobat PTI hebat?</small>
      </div>
      <div className="welcome-bottom"><span>● ● ●</span><span>Versi 1.0 · DOLAN PTI</span></div>
    </section>
  );
}