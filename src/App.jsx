import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  ExternalLink,
  Download,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  SiInstagram,
  SiFigma,
  SiCanva,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { BsMicrosoftTeams } from "react-icons/bs";
import { useState, useEffect } from "react";

// ─── DATA TOOLS & SKILLS ──────────────

const tools = [
  { name: "Figma", icon: <SiFigma />, textClass: "text-purple-400", bgClass: "bg-purple-400/10" },
  { name: "Canva", icon: <SiCanva />, textClass: "text-sky-400", bgClass: "bg-sky-400/10" },
  { name: "HTML", icon: <SiHtml5 />, textClass: "text-orange-400", bgClass: "bg-orange-400/10" },
  { name: "CSS", icon: <SiCss />, textClass: "text-blue-400", bgClass: "bg-blue-400/10" },
  { name: "Ms Office", icon: <BsMicrosoftTeams />, textClass: "text-emerald-400", bgClass: "bg-emerald-400/10" },
  { name: "React", icon: <SiReact />, textClass: "text-sky-400", bgClass: "bg-sky-400/10" },
  { name: "Tailwind", icon: <SiTailwindcss />, textClass: "text-indigo-400", bgClass: "bg-indigo-400/10" },
];

// ─── DATA PROJECTS (8 Portofolio Dibagi 2 Kategori) ──────────────

const projects = [
  // --- UI/UX PROJECTS ---
  {
    title: "WeCare Campus App",
    category: "UI/UX Design",
    type: "uiux", // Penanda untuk filter
    desc: "Desain antarmuka sistem konsultasi dan wellness digital untuk lingkungan kampus menggunakan Figma.",
    textClass: "text-sky-400",
    bgClass: "bg-sky-400/10",
    borderClass: "border-sky-400/20",
    emoji: "📱",
  },
  {
    title: "Prisma Laundry Dashboard",
    category: "UI/UX Design",
    type: "uiux",
    desc: "High-fidelity prototype dan design system untuk dashboard manajemen operasional admin laundry terintegrasi.",
    textClass: "text-purple-400",
    bgClass: "bg-purple-400/10",
    borderClass: "border-purple-400/20",
    emoji: "🎨",
  },
  {
    title: "Mobile Vaccination App",
    category: "UI/UX Design",
    type: "uiux",
    desc: "Redesain antarmuka aplikasi mobile untuk pendaftaran vaksinasi yang user-friendly dan responsif.",
    textClass: "text-emerald-400",
    bgClass: "bg-emerald-400/10",
    borderClass: "border-emerald-400/20",
    emoji: "💉",
  },
  {
    title: "Table Booking Interface",
    category: "UI/UX Design",
    type: "uiux",
    desc: "Desain aplikasi reservasi meja restoran online dengan fokus pada kemudahan checkout pengguna.",
    textClass: "text-amber-400",
    bgClass: "bg-amber-400/10",
    borderClass: "border-amber-400/20",
    emoji: "🍽️",
  },

  // --- DEVELOPMENT PROJECTS ---
  {
    title: "WeCare Fullstack System",
    category: "Development",
    type: "dev",
    desc: "Implementasi sistem konsultasi digital kampus dengan arsitektur modern menggunakan React JS dan Golang.",
    textClass: "text-blue-400",
    bgClass: "bg-blue-400/10",
    borderClass: "border-blue-400/20",
    emoji: "💻",
  },
  {
    title: "Prisma Laundry App",
    category: "Development",
    type: "dev",
    desc: "Aplikasi manajemen operasional laundry performa tinggi yang dibangun menggunakan Next.js dan backend Go.",
    textClass: "text-indigo-400",
    bgClass: "bg-indigo-400/10",
    borderClass: "border-indigo-400/20",
    emoji: "⚙️",
  },
  {
    title: "Hotel Duri Kepa Resort",
    category: "Development",
    type: "dev",
    desc: "Sistem informasi manajemen hotel dengan fitur multi-role akses, dikembangkan menggunakan framework Laravel & Tailwind CSS.",
    textClass: "text-rose-400",
    bgClass: "bg-rose-400/10",
    borderClass: "border-rose-400/20",
    emoji: "🏨",
  },
  {
    title: "SaaS Network Security Audit",
    category: "Development",
    type: "dev",
    desc: "Pengembangan antarmuka frontend interaktif untuk platform vendor keamanan siber.",
    textClass: "text-teal-400",
    bgClass: "bg-teal-400/10",
    borderClass: "border-teal-400/20",
    emoji: "🛡️",
  },
];

const stats = [
  { value: "10+", label: "Proyek Selesai" },
  { value: "2+", label: "Tahun Pengalaman" },
  { value: "5★", label: "Rating Klien" },
  { value: "7", label: "Tools Dikuasai" },
];

const skills = [
  "User Research",
  "Wireframing",
  "Prototyping",
  "Frontend Dev",
  "Usability Testing",
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <span className="text-lg font-bold bg-gradient-to-r from-[#4f8ef7] to-[#a78bfa] bg-clip-text text-transparent">
          Fahmi P
        </span>
        <ul className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,142,247,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(79,142,247,.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#4f8ef7]/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-[#7b5ea7]/20 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-16">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 bg-[#4f8ef7]/10 border border-[#4f8ef7]/25 text-[#4f8ef7] px-4 py-1.5 rounded-full text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4f8ef7] animate-pulse" />
              Available for freelance work
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white mb-4"
          >
            Fahmi Prisma{" "}
            <span className="bg-gradient-to-r from-[#4f8ef7] via-[#a78bfa] to-[#38bdf8] bg-clip-text text-transparent">
              Putra Dani
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl font-medium text-slate-400 mb-4"
          >
            Informatics Engineering | UI/UX & Frontend Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-slate-500 max-w-md leading-relaxed text-[15px] mb-10"
          >
            Fokus mengintegrasikan logika teknis dengan desain antarmuka yang
            intuitif dan berbasis riset untuk menciptakan pengalaman pengguna
            yang mulus dan berdampak.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-3 flex-wrap"
          >
            <a href="#projects">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4f8ef7] to-[#7b5ea7] hover:opacity-90 transition-opacity"
              >
                Lihat Proyek
              </motion.button>
            </a>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-300 border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <Download size={14} />
              Download CV
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-shrink-0"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20px] rounded-full border border-[#4f8ef7]/20"
          >
            <div className="absolute w-3 h-3 bg-[#4f8ef7] rounded-full top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 shadow-[0_0_12px_#4f8ef7]" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-40px] rounded-full border border-dashed border-[#a78bfa]/15"
          />

          <div className="w-[280px] h-[280px] rounded-full bg-gradient-to-br from-[#4f8ef7]/10 to-[#a78bfa]/10 border border-[#4f8ef7]/20 flex items-center justify-center text-8xl">
            👨‍🎨
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 right-[-40px] bg-[#161625] border border-white/8 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl"
          >
            <div className="w-8 h-8 bg-[#a78bfa]/15 rounded-xl flex items-center justify-center text-base">🎨</div>
            <div>
              <p className="text-[11px] text-slate-500">Tool utama</p>
              <p className="text-xs font-semibold text-white">Figma</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-8 left-[-50px] bg-[#161625] border border-white/8 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl"
          >
            <div className="w-8 h-8 bg-[#4f8ef7]/15 rounded-xl flex items-center justify-center text-base">⭐</div>
            <div>
              <p className="text-[11px] text-slate-500">Experience</p>
              <p className="text-xs font-semibold text-white">2+ Years</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-slate-600 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0d0d1a]">
      <div className="max-w-6xl mx-auto px-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#4f8ef7] text-xs font-semibold uppercase tracking-[3px] mb-3"
          >
            Tentang Saya
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-extrabold text-white tracking-tight mb-12"
          >
            Siapa saya?
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-[#13131f] border border-white/7 rounded-2xl p-8 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4f8ef7] to-[#a78bfa]" />
              <div className="w-full h-52 bg-gradient-to-br from-[#4f8ef7]/10 to-[#a78bfa]/10 rounded-xl flex items-center justify-center text-7xl mb-6 border border-white/5">
                👨‍🎨
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Fahmi Prisma Putra Dani</h3>
              <p className="text-[#4f8ef7] text-sm font-medium mb-5">UI/UX Designer & Frontend Dev</p>
              <div className="flex items-center gap-2 bg-[#4f8ef7]/8 border border-[#4f8ef7]/20 px-4 py-3 rounded-xl">
                <Mail size={14} className="text-[#4f8ef7]" />
                <span className="text-[13px] text-[#4f8ef7]">fahmiprismaputradani@gmail.com</span>
              </div>
            </motion.div>

            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-4"
              >
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#13131f] border border-white/7 rounded-xl p-5 text-center">
                    <p className="text-3xl font-extrabold bg-gradient-to-r from-[#4f8ef7] to-[#a78bfa] bg-clip-text text-transparent">
                      {s.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-slate-400 leading-relaxed text-[15px]"
              >
                Saya adalah mahasiswa Teknik Informatika yang bersemangat dalam
                ranah UI/UX Design dan Frontend Development. Setiap antarmuka
                yang saya bangun selalu didasari riset pengguna mendalam dan
                implementasi kode yang rapi untuk menghasilkan produk digital
                yang tidak hanya indah secara visual, namun juga sangat
                fungsional dan responsif.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-2"
              >
                {skills.map((s) => (
                  <span key={s} className="bg-[#4f8ef7]/8 border border-[#4f8ef7]/20 text-[#4f8ef7] text-xs font-medium px-4 py-1.5 rounded-full">
                    {s}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolsSection() {
  const doubled = [...tools, ...tools];

  return (
    <section className="py-24 bg-[#0a0a0f] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#4f8ef7] text-xs font-semibold uppercase tracking-[3px] mb-3"
        >
          Tech Stack
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-white tracking-tight"
        >
          Tools & Skills
        </motion.h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 w-max"
        >
          {doubled.map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              className="min-w-[140px] bg-[#13131f] border border-white/7 rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-white/15 transition-colors"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${tool.bgClass} ${tool.textClass}`}>
                {tool.icon}
              </div>
              <span className="text-sm font-medium text-slate-300">{tool.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [hovered, setHovered] = useState(null);
  // State untuk Tab Filter (Default: "All")
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "UI/UX Design", "Development"];

  // Filter project berdasarkan tab yang aktif
  const filteredProjects = projects.filter((p) => {
    if (activeTab === "All") return true;
    if (activeTab === "UI/UX Design") return p.type === "uiux";
    if (activeTab === "Development") return p.type === "dev";
    return true;
  });

  return (
    <section id="projects" className="py-24 bg-[#0d0d1a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#4f8ef7] text-xs font-semibold uppercase tracking-[3px] mb-3"
            >
              Portofolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold text-white tracking-tight"
            >
              My Projects
            </motion.h2>
          </div>

          {/* TAB BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 bg-[#13131f] p-1.5 rounded-2xl border border-white/5"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#4f8ef7] to-[#7b5ea7] text-white shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </motion.div>
        </div>

        {/* PROJECT GRID DENGAN ANIMASI FILTER */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onHoverStart={() => setHovered(p.title)}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl p-6 overflow-hidden cursor-pointer group border ${p.bgClass} ${p.borderClass}`}
              >
                <div className="h-44 bg-black/20 rounded-xl mb-5 flex items-center justify-center text-4xl border border-white/5">
                  {p.emoji}
                </div>

                <p className={`text-xs font-semibold uppercase tracking-[1.5px] mb-2 ${p.textClass}`}>
                  {p.category}
                </p>
                <h4 className="text-lg font-bold text-white mb-2">{p.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>

                <AnimatePresence>
                  {hovered === p.title && (
                    <motion.div
                      key="hover-overlay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-2xl backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-medium px-5 py-2.5 rounded-full">
                        <ExternalLink size={14} />
                        Lihat Detail
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-gradient-to-br from-[#4f8ef7]/8 to-[#a78bfa]/8 border border-[#4f8ef7]/20 rounded-3xl p-16 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#4f8ef7] to-transparent" />
          <div className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full bg-[#4f8ef7]/8 blur-[60px] pointer-events-none" />
          <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 rounded-full bg-[#a78bfa]/8 blur-[60px] pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 bg-[#4f8ef7]/10 border border-[#4f8ef7]/25 text-[#4f8ef7] px-4 py-1.5 rounded-full text-xs font-semibold mb-6">
              <Sparkles size={12} />
              Let's work together
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Mari Berkolaborasi! 🚀
            </h2>
            <p className="text-slate-400 text-[15px] leading-relaxed max-w-md mx-auto mb-10">
              Punya project menarik? Saya siap membantu mewujudkan ide kamu menjadi pengalaman digital yang memukau.
            </p>

            <div className="flex justify-center flex-wrap gap-3">
              {[
                { href: "https://wa.me/6285719454968", icon: <Phone size={15} />, label: "WhatsApp" },
                { href: "https://instagram.com/putraa.d05", icon: <SiInstagram size={15} />, label: "Instagram" },
                { href: "mailto:fahmiprismaputradani@gmail.com", icon: <Mail size={15} />, label: "Email" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2.5 bg-[#13131f] border border-white/8 hover:border-[#4f8ef7]/35 text-slate-300 hover:text-white px-6 py-3.5 rounded-xl text-sm font-medium transition-colors"
                >
                  {link.icon}
                  {link.label}
                  <ArrowUpRight size={12} className="opacity-40" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <p className="text-center text-slate-600 text-sm mt-10">
          © 2026 Fahmi Prisma Putra Dani · UI/UX Designer & Frontend Developer
        </p>
      </div>
    </section>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export default function App() {
  return (
    <main className="bg-[#0a0a0f] font-sans antialiased overflow-x-hidden scroll-smooth">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ToolsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}