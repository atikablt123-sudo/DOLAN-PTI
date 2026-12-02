import { useEffect, useState } from "react";
import SplashScreen from "./components/SplashScreen";
import WelcomeScreen from "./components/WelcomeScreen";
import Dashboard from "./components/Dashboard";
import Toast from "./components/Toast";
import "./App.css";

type Page = "splash" | "welcome" | "home";

export default function App() {
  const [page, setPage] = useState<Page>("splash");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (page !== "splash") return;
    const timer = window.setTimeout(() => setPage("welcome"), 2100);
    return () => window.clearTimeout(timer);
  }, [page]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  return (
    <main className="app-shell">
      {page === "splash" && <SplashScreen onSkip={() => setPage("welcome")} />}
      {page === "welcome" && <WelcomeScreen onStart={() => setPage("home")} />}
      {page === "home" && <Dashboard onNotify={notify} />}
      <Toast message={toast} />
    </main>
  );
}