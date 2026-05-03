"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const skills = [
  { name: "React", wayang: "arjuna-react", char: "Arjuna", desc: "Frontend yang elegan dan presisi" },
  { name: "Node.js", wayang: "gatotkaca-node", char: "Gatotkaca", desc: "Backend kuat, terbang tinggi" },
  { name: "Database", wayang: "semar-db", char: "Semar", desc: "Bijak menyimpan dan mengelola data" },
  { name: "DevOps", wayang: "bima-devops", char: "Bima", desc: "Infrastruktur kokoh tak tergoyahkan" },
  { name: "AI/ML", wayang: "nakula-ai", char: "Nakula", desc: "Kecerdasan buatan yang adaptif" },
  { name: "Cloud", wayang: "arjuna-cloud", char: "Arjuna v2", desc: "Melayani dari awan tanpa batas" },
  { name: "Next.js", wayang: "arjuna-react", char: "Arjuna", desc: "Fullstack framework andalan" },
  { name: "TypeScript", wayang: "bima-devops", char: "Bima", desc: "Kode yang aman dengan tipe" },
];

const projects = [
  { name: "PromptForge", desc: "AI prompt engineering platform", link: "https://github.com/algojogacor/prompt-forge" },
  { name: "Warung Ilmu", desc: "Platform edukasi digital", link: "https://warung-ilmu.vercel.app" },
  { name: "Sociosekai Clone", desc: "Social media aggregator", link: "https://sociosekai-clone.vercel.app" },
  { name: "YouTube Channel", desc: "Horror Facts ID — 77K views", link: "https://youtube.com/@horrorfactsid" },
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoaded(true);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? window.scrollY / h * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cursor trail (desktop only)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.left = e.clientX + "px";
      cursorRef.current.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Parallax
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current && window.matchMedia("(hover: hover)").matches) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.15}px)`;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div className="scroll-progress" style={{ height: scrollPct + "%" }} />

      {/* Cursor trail (desktop) */}
      <div
        ref={cursorRef}
        className="hidden lg:block pointer-events-none fixed z-[200]"
        style={{ width: 6, height: 6, marginLeft: -3, marginTop: -3 }}
      >
        <div className="absolute inset-0 bg-[#F5C842] rounded-full opacity-60 animate-ping" />
        <div className="absolute inset-0 bg-[#C8922A] rounded-full" />
      </div>

      <main className="relative z-10">
        {/* ========== HERO ========== */}
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
          <div ref={heroRef} className="absolute inset-0 z-0 opacity-20 parallax">
            <Image
              src="/assets/dalang-silhouette.png"
              alt="Dalang silhouette"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>

          {/* Benang dalang */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {[20, 50, 80].map((left, i) => (
              <svg key={i} className="absolute top-0 h-full" style={{ left: left + "%" }}>
                <line x1="0" y1="0" x2="0" y2="100%" stroke="#C8922A" strokeWidth="0.5" opacity="0.15">
                  <animate attributeName="x1" values="0;-3;0;3;0" dur={`${3 + i}s`} repeatCount="indefinite" />
                  <animate attributeName="x2" values="0;3;0;-3;0" dur={`${3 + i}s`} repeatCount="indefinite" />
                </line>
              </svg>
            ))}
          </div>

          <div className="relative z-10 text-center">
            {/* Gunungan kecil */}
            <div className="gunungan-spin w-12 h-12 mx-auto mb-8 opacity-50">
              <Image src="/assets/gunungan.png" alt="Gunungan" width={48} height={48} className="w-full h-full object-contain" />
            </div>

            {/* Nama dengan ink reveal */}
            <h1
              className={`font-display text-[clamp(2.5rem,10vw,5rem)] font-black text-[#F5C842] leading-none transition-all duration-1000 ${
                loaded ? "animate-ink-reveal" : "opacity-0"
              }`}
            >
              ALGOJO
            </h1>

            {/* Subtitle typewriter */}
            <p className="mt-4 font-mono text-sm text-[#7A6A55] h-6">
              {loaded && <Typewriter text="🐚 Digital Dalang — Mengorkestrasi kode seperti wayang" />}
            </p>

            <p className="mt-6 font-body text-[#F0E6D3]/80 max-w-md mx-auto text-sm leading-relaxed">
              Arya Rizky Ardhi Pratama — Developer & Creator dari Indonesia.
              Seperti dalang yang menggerakkan wayang, aku mengorkestrasi kode, AI, dan cloud.
            </p>

            {/* CTA */}
            <a href="#contact" className="inline-block mt-10 btn-gold font-mono text-sm">
              ⚡ Hubungi
            </a>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="w-5 h-8 border border-[#C8922A]/30 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-[#C8922A] rounded-full mt-1.5 animate-bounce" />
            </div>
          </div>
        </section>

        {/* Gunungan divider */}
        <Divider />

        {/* ========== ABOUT ========== */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-8 gunungan-mask overflow-hidden bg-[#120E0A] border border-[#C8922A]/30">
              <div className="w-full h-full flex items-center justify-center font-display text-2xl text-[#C8922A]">
                A
              </div>
            </div>
            <h2 className="font-heading text-[1.75rem] font-bold text-[#C8922A] mb-6">Sang Dalang Digital</h2>
            <p className="font-body text-[#F0E6D3]/70 leading-relaxed max-w-lg mx-auto">
              Aku membangun jembatan antara tradisi dan teknologi. Seperti dalang yang menghidupkan wayang,
              aku menghidupkan ide melalui kode. Spesialisasi di fullstack development, AI orchestration,
              dan cloud infrastructure. Percaya bahwa teknologi terbaik adalah yang bercerita.
            </p>
          </div>
        </section>

        {/* Gunungan divider */}
        <Divider />

        {/* ========== SKILLS ========== */}
        <section className="py-24 px-6 relative">
          {/* Batik background pattern */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8922A' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='12'/%3E%3Ccircle cx='30' cy='30' r='24'/%3E%3Ccircle cx='30' cy='30' r='4' fill='%23C8922A' fill-opacity='0.3'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="font-heading text-[1.75rem] font-bold text-[#C8922A] mb-12">Wayang Digital</h2>

            {/* Scattered skill grid */}
            <div className="grid grid-cols-4 md:grid-cols-4 gap-6 md:gap-10 justify-items-center">
              {skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                  onMouseEnter={() => setHoveredSkill(i)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 relative transition-all duration-300 ${
                      hoveredSkill === i ? "animate-bounce-glow scale-110" : ""
                    }`}
                  >
                    <Image
                      src={`/assets/wayang-${skill.wayang}.png`}
                      alt={skill.char}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-mono text-[0.65rem] md:text-xs text-[#7A6A55] transition-colors group-hover:text-[#C8922A]">
                    {skill.name}
                  </span>
                  {/* Tooltip on hover */}
                  {hoveredSkill === i && (
                    <div className="absolute -bottom-8 bg-[#120E0A] border border-[#C8922A]/30 px-2 py-1 rounded text-[0.6rem] text-[#F0E6D3] whitespace-nowrap z-20">
                      {skill.char}: {skill.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gunungan divider */}
        <Divider />

        {/* ========== PROJECTS ========== */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-[1.75rem] font-bold text-[#C8922A] mb-12 text-center">Karya</h2>
            <div className="space-y-6">
              {projects.map((project, i) => (
                <a
                  key={project.name}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-wayang block p-5 md:p-6 group"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <h3 className="font-heading text-xl font-semibold text-[#C8922A] group-hover:text-[#F5C842] transition-colors">
                    {project.name}
                  </h3>
                  <p className="font-body text-sm text-[#7A6A55] mt-1">{project.desc}</p>
                  <div className="mt-3 font-mono text-xs text-[#C8922A]/50 group-hover:text-[#C8922A] transition-colors">
                    {project.link.replace("https://", "")} →
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CONTACT ========== */}
        <section id="contact" className="py-24 px-6 relative">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, #3D1F5C22 0%, #0A0705 70%)" }}
          />
          <div className="max-w-lg mx-auto text-center relative z-10">
            <h2 className="font-heading text-[1.75rem] font-bold text-[#C8922A] mb-6">Berkarya Bersama</h2>
            <p className="font-body text-[#F0E6D3]/60 mb-8">
              Punya ide, proyek, atau sekadar ingin ngobrol soal tech & wayang?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="https://github.com/algojogacor" target="_blank" rel="noopener noreferrer" className="btn-gold font-mono text-sm">
                GitHub
              </a>
              <a href="https://youtube.com/@horrorfactsid" target="_blank" rel="noopener noreferrer" className="btn-gold font-mono text-sm">
                YouTube
              </a>
              <a href="https://algojogacor.github.io/blog/" target="_blank" rel="noopener noreferrer" className="btn-gold font-mono text-sm">
                Blog
              </a>
            </div>
          </div>
        </section>

        {/* ========== FOOTER ========== */}
        <footer className="py-8 px-6 border-t border-[#C8922A]/10 text-center">
          <p className="font-mono text-[0.65rem] text-[#7A6A55]">
            © 2026 ALGOJO — Arya Rizky Ardhi Pratama · Dibangun dengan kopi & kode
          </p>
        </footer>
      </main>
    </>
  );
}

/* Typewriter component */
function Typewriter({ text }: { text: string }) {
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState<"jawa" | "latin" | "done">("jawa");
  const jawa = "꧋ꦢꦭꦁꦢꦶꦒꦶꦠꦭ꧀";

  useEffect(() => {
    if (phase === "jawa") {
      let i = 0;
      const t = setInterval(() => {
        setDisplay(jawa.slice(0, i + 1));
        i++;
        if (i >= jawa.length) { clearInterval(t); setTimeout(() => setPhase("latin"), 400); }
      }, 100);
      return () => clearInterval(t);
    }
    if (phase === "latin") {
      setDisplay("");
      let i = 0;
      const t = setInterval(() => {
        setDisplay(text.slice(0, i + 1));
        i++;
        if (i >= text.length) { clearInterval(t); setPhase("done"); }
      }, 40);
      return () => clearInterval(t);
    }
  }, [phase]);

  return (
    <span>
      {display}
      <span className={`inline-block w-1.5 h-3.5 bg-[#C8922A] ml-0.5 align-middle ${phase === "done" ? "animate-pulse" : ""}`} />
    </span>
  );
}

/* Gunungan Divider */
function Divider() {
  return (
    <div className="flex justify-center py-4">
      <div className="gunungan-spin w-8 h-8 opacity-30">
        <Image src="/assets/gunungan.png" alt="" width={32} height={32} className="w-full h-full object-contain" />
      </div>
    </div>
  );
}
