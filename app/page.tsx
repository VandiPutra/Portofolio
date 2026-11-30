"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Code, 
  Briefcase, 
  Award, 
  Mail, 
  Phone, 
  ArrowRight, 
  CheckCircle, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Sparkles, 
  MessageSquare, 
  MapPin, 
  BookOpen,
  Calendar,
  Check,
  User,
  Activity,
  ChevronRight,
  Database,
  Terminal,
  Eye
} from "lucide-react";

// Import generated certificate images
import certmyskil from '@/src/assets/images/cert_myskil_Sertifikat1.jpg';
import certAisertifikat from '@/src/assets/images/cert_AI_sertifikat.jpg';
import certuxsertifikat from '@/src/assets/images/cert_ux_sertifikat.jpg';
import Botcamp from '@/src/assets/images/Botcamp.jpg';

// Import generated project screenshot images
import login from "@/src/assets/images/login.jpeg";
import projUmkm from "@/src/assets/images/proj_umkm_1779513505881.png";
import projKanban from "@/src/assets/images/proj_kanban_1779513524800.png";
import projPortfolio from "@/src/assets/images/proj_portfolio_1779513545173.png";

// ==========================================
// SVGs for Technology Logos (High Fidelity)
// ==========================================
const RemoteLogo = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <Image src={src} alt={alt} width={48} height={48} unoptimized className={className} />
);

const HTML5Logo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="w-12 h-12" />;
const CSS3Logo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="w-12 h-12" />;
const JSLogo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-12 h-12" />;
const PHPLogo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" className="w-12 h-12" />;
const LaravelLogo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" alt="Laravel" className="w-12 h-12" />;
const NextjsLogo = () => <RemoteLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="w-12 h-12 dark:invert" />;

// ==========================================
// Mock Data for Projects and Certificates
// ==========================================

interface ProjectData {
  id: string;
  title: string;
  category: string;
  techs: string[];
  description: string;
  details: string[];
  liveSimLink?: string;
  tag: string;
  imageUrl: any;
}

const PROJECTS_DATA: ProjectData[] = [
  {
    id: "login",
    title: "sistem informasi hafalan (Sihafalan)",
    category: "php Native + js",
    techs: ["HTML5", "CSS3", "PHP ", "Tailwind CSS", "JavaScript", "MySQL"],
    description: "Sistem informasi berbasis web untuk mempermudah proses setoran hafalan kepada guru secara digital.",
    details: [
      "Aplikasi web berbasis PHP Native dan MySQL untuk mendigitalisasi proses setoran hafalan siswa, pengelolaan materi Al-Qur'an dan bacaan sholat, pencatatan nilai kelancaran dan tajwid, pemantauan progress hafalan, riwayat setoran, serta pembuatan laporan siswa. Sistem memiliki role Admin dan Guru Wali dengan dashboard visual berbasis Chart.js dan antarmuka responsif menggunakan Bootstrap 5."
    ],
    tag: "php Native + js",
    imageUrl: login
  },
  {
    id: "umkm",
    title: "DagangLokal: Portal E-Commerce UMKM",
    category: "PHP Native",
    techs: ["PHP Native", "HTML5", "CSS3", "JavaScript", "MySQL"],
    description: "Platform toko virtual responsif untuk membantu pengusaha lokal memajang katalog produk dan menghitung pengiriman mandiri.",
    details: [
      "Arsitektur MVC native terstruktur rapi yang aman dari eksploitasi SQL Injection & XSS.",
      "Kalkulator ongkos kirim manual terpadu untuk area lokal.",
      "Alur pemesanan langsung otomatis dialihkan ke pesan WhatsApp dengan rincian pembelian tercetak format PDF."
    ],
    tag: "PHP Native + E-Commerce",
    imageUrl: projUmkm
  },
  {
    id: "kanban",
    title: "Kanban Board Interaktif & Task Manager",
    category: "JavaScript",
    techs: ["HTML5", "CSS3 Grid/Flexbox", "JavaScript (ES6+)", "Local Storage"],
    description: "Aplikasi produktivitas klien-sentris untuk melacak status tugas tim secara interaktif dan instan tanpa server latency.",
    details: [
      "Mendukung fungsionalitas memindahkan kartu antar kolom (To Do, In Progress, Done).",
      "Penyimpanan otomatis menggunakan Local Storage sehingga tugas aman saat halaman dimuat ulang.",
      "Visualisasi status tugas dengan grafik donat interaktif dan pencarian pintar kata kunci."
    ],
    tag: "Interactive JS Tool",
    imageUrl: projKanban
  },
  {
    id: "portfolio",
    title: "Portofolio Profesional & AI Hub v1",
    category: "Sistem Modern",
    techs: ["Next.js", "React 19", "Tailwind CSS v4", "Framer Motion", "Gemini API"],
    description: "Halaman portofolio digital pribadi berkecepatan tinggi dengan asisten AI multi-modal terintegrasi langsung di dalamnya.",
    details: [
      "Mengintegrasikan Gemini API untuk mensimulasikan asisten wawancara virtual.",
      "Mode gelap instan yang ramah di mata dengan transisi CSS custom.",
      "Desain responsif fluid dengan performa skor Google Lighthouse mendekati 100%."
    ],
    tag: "Next.js + AI",
    imageUrl: projPortfolio
  }
];

// sertifikat

interface CertificateData {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: any;
}

const CERTIFICATES_DATA: CertificateData[] = [
  {
    id: "certmyskil",
    title: "Sertifikat Kompetensi - Cascading Style Sheets (CSS)",
    issuer: "MySkill",
    date: "20 Mei 2026",
    imageUrl: certmyskil
  },
  {
    id: "certAI",
    title: "Sertifikat Kompetensi - AI untuk Pengembangan Web",
    issuer: "mySkill",
    date: "1 Juni 2026",
    imageUrl: certAisertifikat
  },
  {
    id: "certux",
    title: "Sertifikat Kompetensi - User Experience (UX) Design",
    issuer: "mySkill",
    date: "17 Juni 2026",
    imageUrl: certuxsertifikat
  },
  {
    id: "fcc-javascript",
    title: "Sertifikat Pembelajaran - Back-End Development Laravel & Php",
    issuer: "Botcamp Bem ",
    date: "24 September 2025",
    imageUrl: Botcamp
  }
];


export default function Home() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return true;
    }

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }

    return document.documentElement.classList.contains("dark");
  });
  
  // Mobile navigation drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Projects interaction - active index for detailed modal
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  // Certificates interaction - active modal
  const [selectedCert, setSelectedCert] = useState<CertificateData | null>(null);

  // Active Section Tracker (for sticky navbar indicators)
  const [activeSection, setActiveSection] = useState<string>("home");

  // Contact Form States
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isFormSending, setIsFormSending] = useState(false);

  // Sticky header background state
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);

  // Glowing mouse blob effect (moves with mouse)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMouseInContainer, setIsMouseInContainer] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode);
    root.style.colorScheme = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");

    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 50);

      const sections = ["home", "skill", "projects", "certificates", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const button = document.getElementById("theme-Toggle");
    if (!button) return;

    const handleThemeButtonClick = () => {
      setDarkMode((prev) => {
        const next = !prev;
        const root = document.documentElement;
        root.classList.toggle("dark", next);
        root.style.colorScheme = next ? "dark" : "light";
        localStorage.setItem("theme", next ? "dark" : "light");
        return next;
      });
    };

    button.addEventListener("click", handleThemeButtonClick);
    return () => button.removeEventListener("click", handleThemeButtonClick);
  }, []);

// Submit contact form - buka Gmail compose dengan data terisi
const handleFormSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!formName || !formEmail || !formMessage) return;

  setIsFormSending(true);
  
  // Siapkan subject dan body email
  const subject = encodeURIComponent(formSubject || `Pesan dari ${formName} via Portfolio`);
  const body = encodeURIComponent(
    `Nama Pengirim: ${formName}\n` +
    `Email Pengirim: ${formEmail}\n\n` +
    `--- PESAN ---\n` +
    `${formMessage}\n\n` +
    `---\nDikirim dari form kontak portfolio Yusuf Afandi`
  );
  
  // Buat URL Gmail compose
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=afandiy138@gmail.com&su=${subject}&body=${body}`;
  
  // Buka tab baru ke Gmail
  window.open(gmailUrl, '_blank');
  
  // Tampilkan pesan sukses setelah delay singkat
  setTimeout(() => {
    setIsFormSending(false);
    setFormSubmitted(true);
  }, 500);
};


  return (
    <div id="top" className="relative overflow-hidden min-h-screen">
      {/* Background visual graphics */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-grid-pattern opacity-100 z-0" />
      
      {/* Dynamic Aura Glow Blob in background (interactive with mouse placement) */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none opacity-20 dark:opacity-30 transition-transform duration-200 z-0 bg-gradient-to-tr from-sky-500 violet-500 to-rose-500"
        style={{
          left: `${mousePos.x - 300}px`,
          top: `${mousePos.y - 300}px`,
          transform: isMouseInContainer ? 'scale(1.15)' : 'scale(1)',
        }}
      />

      {/* ==========================================
          HEADER / NAVBARSECTION 
          ========================================== */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isHeaderSticky 
            ? "py-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.08)] border-b border-slate-200/70 dark:border-slate-800/80" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand Logo with beautiful icon markup */}
          <a href="#top" className="flex items-center gap-3 group select-none">
            <div className="w-fit h-fit flex items-center justify-center">
              <Image
                src="/logo/logo1-removebg-preview.png"
                alt="Logo Yusuf"
                width={80}
                height={80}
                className="w-16 h-16 object-contain drop-shadow-[0_2px_6px_rgba(15,23,42,0.12)]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-base tracking-tight text-slate-900 dark:text-white transition-colors duration-300">
                Yusuf Afandi
              </span>
              <span className="text-[10px] font-mono tracking-[0.22em] text-slate-500 dark:text-slate-400 -mt-1 leading-none">
                TARI PUTRA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Responsive) */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/60 dark:bg-slate-900/50 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-700/70 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md select-none">
            {[
              { id: "home", label: "Home" },
              { id: "skill", label: "Skill" },
              { id: "projects", label: "Project" },
              { id: "certificates", label: "Sertifikat" },
              { id: "contact", label: "Contact" }
            ].map((section) => (
              <a 
                key={section.id}
                href={`#${section.id}`} 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === section.id 
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10 dark:bg-sky-500 dark:text-slate-950" 
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons (Dark mode & Hamburg Menu) */}
          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors duration-300 shadow-sm backdrop-blur-sm"
              aria-label="Toggle Dark Mode"
              id="theme-Toggle"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 select-none bg-slate-50/80 dark:bg-slate-900/30 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>ID</span>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors shadow-sm"
              aria-label="Open mobile navigation"
              id="mobile-Menu-Btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay and Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-45"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[280px] h-full bg-white dark:bg-slate-950 shadow-2xl border-l border-slate-200 dark:border-slate-800 z-50 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header of Drawer */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800/50 mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
                      <Image
                        src="/logo/logo1-removebg-preview.png"
                        alt="Profile"
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-display font-semibold text-sm">Navigation</span>
                  </div>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                    id="close-Mobile-Menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Vertical Links list */}
                <nav className="flex flex-col gap-2">
                  {[
                    { id: "home", label: "Home", sub: "Kembali ke Beranda" },
                    { id: "skill", label: "Skill", sub: "Teknologi yang saya kuasai" },
                    { id: "projects", label: "Project", sub: "Karya digital terbaik saya" },
                    { id: "certificates", label: "Sertifikat", sub: "Bukti kompetensi industri" },
                    { id: "contact", label: "Contact", sub: "Kirim pesan langsung" }
                  ].map((item) => (
                    <a 
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group p-3 rounded-2xl flex flex-col transition-all duration-300 ${
                        activeSection === item.id 
                          ? "bg-indigo-50 dark:bg-indigo-950/40 border-l-4 border-indigo-600" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-900/50"
                      }`}
                    >
                      <span className={`font-display text-sm font-semibold ${
                        activeSection === item.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-800 dark:text-slate-100"
                      }`}>
                        {item.label}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-sans leading-none">
                        {item.sub}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer info */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/50 text-center">
                <p className="text-xs text-slate-500 font-mono">Yusuf Afandi Tari Putra</p>
                <p className="text-[10px] text-slate-400 mt-1">Frond End Web Developer</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ==========================================
          MAIN LAYOUT CONTENT
          ========================================== */}
      <main 
        className="max-w-7xl mx-auto px-6 relative z-10"
        onMouseMove={(e) => {
          setMousePos({ x: e.pageX, y: e.pageY });
          setIsMouseInContainer(true);
        }}
        onMouseLeave={() => setIsMouseInContainer(false)}
      >

        {/* ==========================================
            HERO / HOME SECTION
            ========================================== */}
        <section 
          id="home" 
          className="pt-32 pb-20 md:pt-44 md:pb-28 min-h-[90vh] flex flex-col justify-center relative"
        >
          <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-sky-500/10" />
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            <div className="md:col-span-7 flex flex-col gap-6 text-left">
              <div className="inline-flex items-center gap-2 bg-white/70 dark:bg-slate-900/70 border border-indigo-200/80 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300 px-3 py-1.5 rounded-full text-xs font-semibold w-fit tracking-[0.18em] uppercase select-none shadow-[0_10px_30px_rgba(99,102,241,0.12)] backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for work
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black leading-[0.95] tracking-[-0.04em] text-slate-900 dark:text-white">
                  Halo, Saya
                  <span className="block bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 dark:from-indigo-400 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
                    Yusuf Afandi Tari Putra
                  </span>
                </h1>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-semibold tracking-tight text-slate-700 dark:text-slate-300">
                  Front-End Web Developer
                </h2>
              </div>

              <p className="text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Seorang pengembang aplikasi <span className="font-semibold text-slate-800 dark:text-slate-200">front-end</span> yang terus berkembang, fokus pada <strong className="text-amber-500 dark:text-sky-400 font-medium">HTML & CSS</strong> dan <strong className="text-amber-500 dark:text-sky-400 font-medium">JavaScript</strong> untuk membangun produk yang cepat, rapi, dan siap digunakan.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
                <a 
                  href="mailto:afandiy138@gmail.com?subject=Pesan%20dari%20Portfolio%20Yusuf&body=Halo%20Yusuf%2C%0A%0ASaya%20ingin%20diskusi%20tentang%20%5Bisi%20topik%5D.%0A%0ATerima%20kasih."
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm hover:from-indigo-500 hover:to-violet-500 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_18px_30px_rgba(99,102,241,0.35)] group"
                  id="cta-contact"
                >
                  Hubungi Yusuf
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>
                <a 
                  href="#projects"
                  className="px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800/80 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm backdrop-blur-sm"
                  id="cta-projects"
                >
                  Lihat Hasil Proyek
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-slate-200/50 dark:border-slate-800/50 max-w-lg select-none">
                <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 p-3 border border-slate-200/60 dark:border-slate-800/80">
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-indigo-600 dark:text-sky-400">100%</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Kode Terstruktur & Responsif</p>
                </div>
                <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 p-3 border border-slate-200/60 dark:border-slate-800/80">
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-indigo-600 dark:text-sky-400">4+</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Sertifikasi Kompetensi</p>
                </div>
                <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-900/40 p-3 border border-slate-200/60 dark:border-slate-800/80">
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-indigo-600 dark:text-sky-400">4+</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Teknologi Inti Utama</p>
                </div>
              </div>

            </div>

            {/* Hero Right Visual Column - Card showcase mockups */}
            <div className="md:col-span-5 relative flex justify-center">
              
              <div className="relative w-full max-w-[380px] aspect-square rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl flex flex-col justify-between overflow-hidden group">
                {/* Visual mesh pattern decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />

                {/* Simulated Web Editor Card Header */}
                <div className="flex items-center justify-between pb-3 border-b border-rose-100/30">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-200/55 dark:bg-slate-800/80 px-2.5 py-1 rounded-md">
                    Yusuf afandi tari putra
                  </span>
                </div>

                {/* Central code representation lines */}
                <div className="flex-1 flex flex-col justify-center gap-2.5 font-mono text-xs text-slate-600 dark:text-slate-300 py-4 select-none">
                  <div className="text-pink-500 font-semibold flex items-center gap-1">
                    <span>const </span>
                    <span className="text-slate-800 dark:text-sky-300">developer</span>
                    <span className="text-slate-500">=</span>
                    <span className="text-amber-500">{'{'}</span>
                  </div>
                  <div className="pl-4 flex items-center gap-2">
                    <span className="text-slate-500">nama:</span>
                    <span className="text-emerald-500 dark:text-emerald-400">{"\"Yusuf Afandi Tari Putra\""}</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="pl-4 flex items-center gap-2">
                    <span className="text-slate-500">keahlian:</span>
                    <span className="text-emerald-500 dark:text-emerald-400">{"[\"Html & Css\", \"JS\", \"PHP\"]"}</span>
                    <span className="text-slate-400">,</span>
                  </div>
                  <div className="pl-4 flex items-center gap-2">
                    <span className="text-slate-500">kondisi:</span>
                    <span className="text-amber-500">true</span>
                    <span className="text-slate-500 font-sans text-[11px] bg-sky-100 dark:bg-sky-950 px-1.5 py-0.5 rounded-sm dark:text-sky-300">Ready for hire</span>
                  </div>
                  <div className="text-pink-500 font-semibold flex items-center gap-1">
                    <span className="text-amber-500">{'}'}</span>
                  </div>
                </div>

                {/* Card footer metrics */}
                <div className="p-3 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-500 font-mono">Status Sistem</span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Online & Aktif</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-mono">Lokasi</span>
                    <span className="text-xs font-semibold block text-slate-800 dark:text-slate-200">Jawa Timur, ID</span>
                  </div>
                </div>

              </div>

              {/* absolute visual decorations backing layout */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-600/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-sky-500/10 rounded-full blur-xl pointer-events-none" />

            </div>

          </div>
        </section>


        {/* ==========================================
            SKILL SECTION
            ========================================== */}
        <section 
          id="skill" 
          className="py-24 border-t border-slate-200/50 dark:border-slate-800/50 relative scroll-mt-20"
        >
          <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold font-mono tracking-widest uppercase text-indigo-600 dark:text-sky-400">Teknologi Inti</span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white">
              Keahlian & Penguasaan Teknologi
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Yusuf Afandi Tari Putra memprioritaskan pemahaman mendalam pada tumpukan teknologi modern untuk menghasilkan kode aplikasi web berkinerja tinggi yang aman, responsif, dan mudah dipelihara.
            </p>
          </div>

          {/* Sleek, Beautifully Bounded Technology Cards featuring Logos with Custom-Themed Borders */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 max-w-5xl mx-auto px-4">
            {[
              { 
                component: <HTML5Logo />, 
                name: "HTML5", 
                cardStyle: "border-orange-500/30 dark:border-orange-500/20 hover:border-orange-500 hover:shadow-orange-500/10 hover:bg-orange-500/5 dark:hover:bg-orange-500/5 bg-orange-50/30 dark:bg-orange-950/5"
              },
              { 
                component: <CSS3Logo />, 
                name: "CSS3", 
                cardStyle: "border-sky-500/30 dark:border-sky-500/20 hover:border-sky-500 hover:shadow-sky-500/10 hover:bg-sky-500/5 dark:hover:bg-sky-500/5 bg-sky-50/30 dark:bg-sky-950/5"
              },
              { 
                component: <JSLogo />, 
                name: "JavaScript", 
                cardStyle: "border-yellow-500/30 dark:border-yellow-500/20 hover:border-yellow-500 hover:shadow-yellow-500/10 hover:bg-yellow-500/5 dark:hover:bg-yellow-500/5 bg-yellow-50/20 dark:bg-yellow-950/5"
              },
              { 
                component: <PHPLogo />, 
                name: "PHP", 
                cardStyle: "border-indigo-500/30 dark:border-indigo-500/20 hover:border-indigo-500 hover:shadow-indigo-500/10 hover:bg-indigo-500/5 dark:hover:bg-indigo-500/5 bg-indigo-50/30 dark:bg-indigo-950/5"
              },
              { 
                component: <LaravelLogo />, 
                name: "Laravel", 
                cardStyle: "border-red-500/30 dark:border-red-500/20 hover:border-red-500 hover:shadow-red-500/10 hover:bg-red-500/5 dark:hover:bg-red-500/5 bg-red-50/30 dark:bg-red-950/5"
              },
              { 
                component: <NextjsLogo />, 
                name: "Next.js", 
                cardStyle: "border-slate-400/30 dark:border-slate-700/60 hover:border-slate-900 dark:hover:border-white hover:shadow-slate-500/10 hover:bg-slate-500/5 dark:hover:bg-white/5 bg-slate-50/30 dark:bg-slate-950/5"
              }
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className={`group flex flex-col items-center justify-center p-6 rounded-[2.5rem] border-[2px] shadow-xs transition-all duration-300 w-32 h-32 sm:w-40 sm:h-40 ${skill.cardStyle}`}
              >
                {/* Premium Inner Ring Border for the Logo */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[1.75rem] border border-slate-150 dark:border-slate-800/80 bg-white dark:bg-slate-950 flex items-center justify-center shadow-inner group-hover:border-transparent group-hover:shadow-[inset_0_-4px_12px_rgba(0,0,0,0.05)] transition-all duration-300">
                  <div className="transform transition-transform duration-300 group-hover:scale-110">
                    {skill.component}
                  </div>
                </div>

                <span className="mt-3 text-[11px] sm:text-xs font-mono font-bold text-slate-700 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </section>


        {/* ==========================================
            PROJECTS SECTION
            ========================================== */}
        <section 
          id="projects" 
          className="py-24 border-t border-slate-200/50 dark:border-slate-800/50 relative scroll-mt-20"
        >
          <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold font-mono tracking-widest uppercase text-indigo-600 dark:text-sky-400">Katalog Karya</span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white">
              Karya & Proyek Terpilih
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Rangkuman fungsional dari aplikasi web berdaya guna tinggi yang dirancang khusus oleh Yusuf Afandi untuk memecahkan problematika digital.
            </p>
          </div>

          {/* Project Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS_DATA.map((project) => (
              <div 
                key={project.id}
                className="group relative bg-white dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* High Quality Project Screen Showcase */}
                  <div 
                    onClick={() => setSelectedProject(project)}
                    className="relative w-full rounded-2xl overflow-hidden border border-slate-150 dark:border-slate-800/80 bg-slate-100 dark:bg-slate-950/45 cursor-pointer mb-5 shadow-sm transition-all duration-300 group-hover:border-indigo-500/20 dark:group-hover:border-sky-500/30"
                  >
                    <Image 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="text-xs font-semibold text-white bg-slate-900/90 px-3.5 py-2 rounded-xl border border-white/10 flex items-center gap-1.5 backdrop-blur-xs shadow-md">
                        <Eye className="w-4 h-4 text-indigo-400 dark:text-sky-400" />
                        Pratinjau Proyek
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400">
                      {project.category}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600 dark:text-sky-400 font-mono">
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white mb-2.5">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techs.map((t, idx) => (
                      <span 
                        key={idx}
                        className="text-[10px] font-mono tracking-wide px-2.5 py-1 bg-slate-100/60 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/80 rounded-md text-slate-600 dark:text-slate-350"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
                  {/* Button to show detail modal */}
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-sky-400 flex items-center gap-1.5 transition-colors group/btn"
                    id={`view-detail-${project.id}`}
                  >
                    Pelajari Fungsionalitas 
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </section>

        {/* ==========================================
            CERTIFICATE SECTION
            ========================================== */}
        <section 
          id="certificates" 
          className="py-24 border-t border-slate-200/50 dark:border-slate-800/50 relative scroll-mt-20"
        >
          <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold font-mono tracking-widest uppercase text-indigo-600 dark:text-sky-400">Legitimasi Kompetensi</span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white">
              Sertifikasi Profesional
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Rangkaian sertifikasi industri yang berhasil diraih Yusuf Afandi sebagai penjamin mutu pengerjaan rekayasa lunak web.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATES_DATA.map((cert) => (
              <div 
                key={cert.id}
                className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all h-full"
              >
                {/* Visual Seal Emblem in decor background of certificatecard */}
                <div className="absolute top-4 right-4 text-indigo-500/5 dark:text-sky-400/5 group-hover:text-amber-500/10 select-none pointer-events-none transition-colors">
                  <Award className="w-14 h-14" />
                </div>

                <div className="flex flex-col gap-3">
                  {/* High Quality Certificate Preview Image */}
                  <div 
                    onClick={() => setSelectedCert(cert)}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-150 dark:border-slate-800 bg-slate-100 dark:bg-slate-950/40 cursor-pointer"
                  >
                    <Image 
                      src={cert.imageUrl} 
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="text-[10px] font-semibold text-white bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 backdrop-blur-xs">
                        <Eye className="w-3.5 h-3.5" />
                        Pratinjau
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-7 h-7 rounded-lg bg-orange-500/5 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-amber-400 shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono tracking-wider font-semibold uppercase">SERTIFIKAT RESMI</span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-slate-950 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-450 font-medium font-sans leading-relaxed">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/40 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400">Pemberian:</span>
                    <span className="text-slate-600 dark:text-slate-350">{cert.date}</span>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedCert(cert)}
                    className="w-full text-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white text-slate-600 dark:text-slate-400 text-xs font-semibold transition-all"
                    id={`open-cert-${cert.id}`}
                  >
                    Verifikasi Sertifikat
                  </button>
                </div>

              </div>
            ))}
          </div>
        </section>


        {/* ==========================================
            CONTACT / HUBUNGI SAYA SECTION
            ========================================== */}
        <section 
          id="contact" 
          className="py-24 border-t border-slate-200/50 dark:border-slate-800/50 relative scroll-mt-20"
        >
          <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold font-mono tracking-widest uppercase text-indigo-600 dark:text-sky-400">Mulai Kolaborasi</span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white">
              Hubungi Yusuf Afandi Tari Putra
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Ada proyek Front End atau sekadar diskusi soal tampilan web? Yuk, hubungi saya. Saya senang belajar bareng dan berkolaborasi.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Layout Side A: Channels, Bios & Quick Contacts */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 flex items-center justify-center text-sky-500">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Motivasi Saya</h4>
                    <p className="text-xs text-slate-500 font-mono">Lokasi Bondowos,Jawa Timur,Indonesia</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed font-sans mt-1">
                  Saya mahasiswa asal Jawa Timur yang berkomitmen belajar Front End secara konsisten. Bukan hanya paham, tapi saya ingin terbiasa dan terus berkembang setiap hari.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono mt-2 select-none">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>Jawa Timur, Indonesia</span>
                </div>
              </div>

              {/* Direct channels List */}
              <div className="flex flex-col gap-3">
                
                <a 
                  href="mailto:afandiy138@gmail.com" 
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-400 transition-all flex items-center justify-between"
                  id="direct-email"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-slate-500 font-mono">Saluran Surel</span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">afandiy138@gmail.com</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a 
                  href="https://instagram.com/avantraaa" 
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-indigo-400 transition-all flex items-center justify-between"
                  id="direct-instagram"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-500">
                      <ExternalLink className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-slate-500 font-mono">Instagram</span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">@avantraaa</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>


                <div className="flex gap-3 mt-1 select-none">
                  <a 
                    href="https://github.com/Vandyyzz" 
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 text-xs font-bold font-sans"
                    id="social-github"
                  >
                    <Github className="w-4 H-4" />
                    GitHub
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/yusuf-afandi-tari-putra-973807409/" 
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex-1 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 text-xs font-bold font-sans"
                    id="social-linkedin"
                  >
                    <Linkedin className="w-4 h-4 text-blue-500" />
                    LinkedIn
                  </a>
                </div>

              </div>

            </div>

            {/* Contact Layout Side B: Premium selection (Inquiry form) */}
            <div className="lg:col-span-8">
              
              <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                
                {/* Control Tab Bar (Simplified header instead of tabs) */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 select-none">
                  <div className="p-2 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-sky-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 font-sans">Kirim Pesan Konvensional</h4>
                    <p className="text-[10px] text-slate-500 font-mono">Hubungi Yusuf Secara Langsung</p>
                  </div>
                </div>

                {/* Form content viewer */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="flex-1 flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      {!formSubmitted ? (
                        <motion.form 
                          key="contact-form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleFormSubmit}
                          className="space-y-4"
                        >
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 font-mono">NAMA LENGKAP</label>
                              <input 
                                type="text"
                                required
                                value={formName}
                                onChange={(e) => setFormName(e.target.value)}
                                placeholder="Ketik nama Anda..."
                                className="text-xs px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 transition-all font-sans"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 font-mono">ALAMAT SUREL (EMAIL)</label>
                              <input 
                                type="email"
                                required
                                value={formEmail}
                                onChange={(e) => setFormEmail(e.target.value)}
                                placeholder="nama@alamat.com"
                                className="text-xs px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 transition-all font-sans"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 font-mono">SUBJEK HUBUNGAN</label>
                            <input 
                              type="text"
                              value={formSubject}
                              onChange={(e) => setFormSubject(e.target.value)}
                              placeholder="Lowongan Pekerjaan / Konsultasi Sistem / Penawaran Kerjasama"
                              className="text-xs px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 transition-all font-sans"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 font-mono">ISI PESAN TERMULIA</label>
                            <textarea 
                              rows={4}
                              required
                              value={formMessage}
                              onChange={(e) => setFormMessage(e.target.value)}
                              placeholder="Ketik rincian pesan atau undangan diskusi Anda di sini..."
                              className="text-xs px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 transition-all font-sans resize-none"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isFormSending}
                            className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs text-center flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors disabled:bg-indigo-300 animate-none cursor-pointer"
                            id="submit-form-btn"
                          >
                            {isFormSending ? "Mengirimkan Pesan..." : "Kirimkan Pesan Anda Sekarang"}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </motion.form>
                      ) : (
                        // Physical simulated receipt invoice showing success parameters
                        <motion.div 
                          key="form-success"
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 text-center flex flex-col justify-center items-center gap-4 py-12"
                        >
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                            <Check className="w-6 h-6" />
                          </div>
                          <h4 className="font-display font-bold text-lg text-emerald-800 dark:text-emerald-400">
                            Pesan Anda Sukses Terkirim!
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                            Terima kasih, <strong>{formName}</strong>. Simulasi receipt rincian data Anda telah tercatat dengan baik. Yusuf Afandi atau sistem pendukung administrasi kami akan mengkaji isi pesan Anda dalam waktu ringkas.
                          </p>
                          
                          {/* Receipt parameters info */}
                          <div className="w-full max-w-sm rounded-[10px] bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 p-4 font-mono text-[10px] text-left text-slate-500 space-y-1 mt-4 select-none">
                            <div className="text-slate-800 dark:text-slate-350 font-bold border-b pb-1 mb-2 text-center text-xs">OFFICIAL SUBMISSION RECEIPT</div>
                            <div><span className="text-slate-400">PENGIRIM:</span> {formName}</div>
                            <div><span className="text-slate-400">EMAIL:</span> {formEmail}</div>
                            <div><span className="text-slate-400">SUBJEK:</span> {formSubject || "-"}</div>
                            <div><span className="text-slate-400">STATUS:</span> COMPLETED (SUCCESS)</div>
                            <div className="border-t pt-2 mt-2 text-center text-[9px] text-slate-400">TERIMA KASIH ATAS KUNJUNGAN ANDA</div>
                          </div>

                          <button 
                            onClick={() => {
                              setFormSubmitted(false);
                              setFormName("");
                              setFormEmail("");
                              setFormSubject("");
                              setFormMessage("");
                            }}
                            className="mt-6 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 transition-colors cursor-pointer"
                            id="reset-form-btn"
                          >
                            Kirim Pesan Baru
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

      </main>

      {/* ==========================================
          FOOTER COMPONENT
          ========================================== */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/100 bg-white dark:bg-slate-950 py-12 relative z-10 select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
              <Image
                src="/logo/logo1-removebg-preview.png"
                alt="Profile"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
    <div className="flex flex-col text-left">
      <span className="text-xs font-bold font-display text-slate-900 dark:text-white leading-tight">Yusuf Afandi Tari Putra</span>
      <span className="text-[10px] text-slate-500 font-mono mt-0.5">Portfolio</span>
    </div>
  </div>

          <p className="text-xs text-slate-500 font-sans text-center sm:text-right">
            &copy; 2026 Yusuf Afandi Tari Putra. Semua hak cipta dilindungi undang-undang.
          </p>
        </div>
      </footer>

      {/* ==========================================
          MODALS VIEWERS FOR DETAILED EXPLORATIONS (PROJECTS)
          ========================================== */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 pointer-events-auto"
            />
            {/* Modal Body Container */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 inset-x-4 sm:inset-x-0 sm:max-w-2xl sm:mx-auto h-fit my-auto max-h-[92vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 z-55 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-150 dark:border-slate-800 mb-6 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-indigo-500/10 text-indigo-600 px-3 py-1 rounded-sm">DETIL STRUKTUR PROYEK</span>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600"
                  id="close-project-modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* High Quality Project Screen Showcase inside Modal */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900/50 shadow-sm mb-6 shrink-0">
                <Image 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title}
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col gap-4 text-left">
                <h3 className="font-display font-bold text-2xl text-slate-950 dark:text-white">
                  {selectedProject.title}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-1.5 py-1">
                  {selectedProject.techs.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350">{t}</span>
                  ))}
                </div>


              </div>

              <div className="mt-8 pt-4 border-t border-slate-150 dark:border-slate-800/80 flex flex-col sm:flex-row gap-2 justify-end select-none">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
                >
                  Tutup Tinjauan
                </button>
                <a 
                  href="#contact" 
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white text-center"
                >
                  Tanyakan Terkait Sistem Ini &rarr;
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ==========================================
          MODALS VIEWERS FOR DETAILED EXPLORATIONS (CERTIFICATES)
          ========================================== */}
      <AnimatePresence>
        {selectedCert && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 pointer-events-auto"
            />
            {/* Modal Body Container */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 inset-x-4 sm:inset-x-0 sm:max-w-2xl sm:mx-auto h-fit my-auto max-h-[92vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 z-55 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-800/60 mb-6 shrink-0">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-sky-400">
                  <Award className="w-5 h-5" />
                  <span className="text-xs font-mono font-bold">SERTIFIKAT & KEAHLIAN</span>
                </div>
                <button 
                  onClick={() => setSelectedCert(null)}
                  className="p-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600"
                  id="close-cert-modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Actual Certificate High Fidelity Image Preview */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm mb-6 shrink-0 bg-white dark:bg-slate-900/50">
                <Image 
                  src={selectedCert.imageUrl} 
                  alt={selectedCert.title}
                  width={1200}
                  height={900}
                  className="w-full h-auto object-contain"
                  sizes="(max-width: 768px) 100vw, 768px"
                  referrerPolicy="no-referrer"
                />
              </div>



              <div className="mt-8 pt-4 border-t border-slate-150 dark:border-slate-800/80 flex justify-end select-none">
                <button 
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Selesai Memeriksa
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
