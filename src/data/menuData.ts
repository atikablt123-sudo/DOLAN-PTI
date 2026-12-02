import { BookOpen, Zap, Code2, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type MenuItem = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
};

export const menuItems: MenuItem[] = [
  { title: "Materi Seru", subtitle: "Modul & video", icon: BookOpen, color: "blue" },
  { title: "Kuis & Misi", subtitle: "Raih bonus XP", icon: Zap, color: "cyan" },
  { title: "Lab Praktik", subtitle: "Simulasi koding", icon: Code2, color: "purple" },
  { title: "Peringkat", subtitle: "Top 3 di kelas!", icon: Trophy, color: "teal" },
];

export const topics = [
  { number: "01", category: "Dasar Logika", xp: "+100 XP", title: "Mengenal Algoritma", description: "Langkah sistematis memecahkan masalah" },
  { number: "02", category: "Pemrograman", xp: "+150 XP", title: "Dasar Pemrograman", description: "Kenali variabel, tipe data, dan operator" },
  { number: "03", category: "Jaringan", xp: "+120 XP", title: "Jelajah Jaringan Komputer", description: "Kenali cara perangkat saling terhubung" },
];