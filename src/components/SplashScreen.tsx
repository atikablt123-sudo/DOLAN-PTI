import { Code2, Sparkles, Gamepad2 } from "lucide-react";

type Props = { onSkip: () => void };

function Robot({ large = false }: { large?: boolean }) {
  return (
    <div className={`robot ${large ? "robot-large" : ""}`} aria-label="Maskot robot DOLAN PTI">
      <span className="robot-antenna" />
      <span className="robot-ear left" /><span className="robot-ear right" />
      <div className="robot-screen">
        <span className="robot-eye left" /><span className="robot-eye right" />
        <span className="robot-mouth" />
      </div>
      <span className="robot-chest">PTI</span>
    </div>
  );
}

export default function SplashScreen({ onSkip }: Props) {
  return (
    <section className="full-screen splash-page">
      <div className="splash-orb orb-one" /><div className="splash-orb orb-two" />
      <div className="splash-status"><span>9:41</span><span>▮▮▮　◉　▰</span></div>
      <div className="splash-decor decor-code"><Code2 /></div>
      <div className="splash-decor decor-spark"><Sparkles /></div>
      <div className="splash-content">
        <div className="splash-emblem"><Robot /></div>
        <div className="splash-wordmark">DOLAN <span>PTI</span></div>
        <p className="splash-tagline">Main • Belajar • Jelajah</p>
        <div className="splash-loading"><span /></div>
        <small>Menyiapkan petualanganmu...</small>
      </div>
      <button className="skip-splash" onClick={onSkip}>Lewati <span>›</span></button>
      <div className="splash-footer">PETUALANGAN TEKNOLOGI DIMULAI DI SINI</div>
    </section>
  );
}

export { Robot };