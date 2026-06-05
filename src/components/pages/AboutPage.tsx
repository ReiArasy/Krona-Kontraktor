/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import PageTransition from "../ui/PageTransition";
import { Compass, Lightbulb, Recycle } from "lucide-react";

export default function AboutPage() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const team = [
    {
      name: "Ir. Pradipta Baskara, M.Ars",
      role: "Principal & Creative Director",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Amara Gitanjali, B.Arch",
      role: "Lead Residential Architect",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Rayhan Danendra, M.Sc",
      role: "Head of Structural Curation",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const values = [
    {
      title: "Fungsi",
      icon: <Compass className="w-6 h-6 text-accent" />,
      desc: "Menolak segala bentuk kerumitan kosmetik berlebihan. Setiap sudut ruang didefinisikan demi kebermanfaatan hidup penggunanya secara jujur.",
    },
    {
      title: "Estetika",
      icon: <Lightbulb className="w-6 h-6 text-accent" />,
      desc: "Mendesain proporsi visual berbasis palet gelap luhur berselimutkan kehangatan cahaya fajar keemasan, melahirkan keteduhan abadi.",
    },
    {
      title: "Keberlanjutan",
      icon: <Recycle className="w-6 h-6 text-accent" />,
      desc: "Menerapkan ventilasi silang terkendali, materialitas lokal berkarakter tangguh, serta memelihara keselarasan alam sekitar tapak.",
    },
  ];

  const servicesList = [
    "Konsultasi & Perencanaan Desain Fasad Utama",
    "Penyusunan Cetak Biru Tata Ruang & Konstruksi",
    "Kurasi Interior & Materialitas Premium Terpadu",
    "Arsitektur Lanskap Tropis & Pengolahan Tapak",
  ];

  const sentence = "Kami percaya arsitektur membentuk cara manusia hidup.";
  const words = sentence.split(" ");

  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight">
        
        {/* Section 1 — Hero Text (no image, just typography) */}
        <section className="w-full h-screen bg-bg-dark flex items-center justify-center px-6 md:px-12 text-center select-none relative border-b border-white/5">
          <div className="absolute inset-0 bg-[#050B1A]/50 pointer-events-none" />
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="font-serif text-4.5xl md:text-[80px] font-light text-white leading-tight max-w-5xl relative z-10 block"
          >
            {words.map((word, idx) => (
              <motion.span
                key={idx}
                variants={wordVariants}
                className="inline-block mr-4 md:mr-6"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          
          <div className="absolute bottom-12 items-center flex flex-col text-[11px] uppercase tracking-widest text-text-muted font-mono">
            <span>MEMASUKI ATELIER KRONA</span>
            <div className="w-4 h-[1px] bg-accent mt-2" />
          </div>
        </section>

        {/* Section 2 — Company Story */}
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="aspect-[4/3] w-full overflow-hidden sharp-card bg-bg-dark relative">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
              alt="Atelier Office Story Frame"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/35 to-transparent pointer-events-none" />
          </div>
          <div className="flex flex-col space-y-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-mono">
              SEJARAH & FILOSOFI
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light leading-tight">
              Krona: Rekat Karya Sejak Kemakmuran Ideologis
            </h2>
            <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed">
              Dilahirkan dari kolaborasi para kurator visual dan insinyur idealis, Krona mendedikasikan seluruh pengerjaannya di kawasan Nusantara untuk mendefinisikan ulang batas kemewahan. Kemewahan sejati bukanlah padatnya ornamen pelapis permukaan, melainkan kepresisian orientasi cahaya, keluasan bayangan, sirkulasi tanpa hambatan fisik, dan keaslian material.
            </p>
            <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed border-l border-accent/20 pl-4">
              Krona tumbuh berkomitmen menghadirkan arsitektur kontemporer dengan integritas struktural yang tangguh terhadap iklim serta relevan hingga jangka panjang.
            </p>
          </div>
        </section>

        {/* Section 3 — Values (Pillars) */}
        <section className="py-20 bg-bg-dark border-t border-b border-white/5 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col space-y-16">
            <div className="text-center flex flex-col space-y-2 select-none">
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-mono">
                PRINSIP DESAIN
              </span>
              <h2 className="font-serif text-3.5xl md:text-5xl text-white font-light">
                Tiga Pilar Utama Krona
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              {values.map((val) => (
                <div key={val.title} className="flex flex-col items-center md:items-start space-y-4">
                  <div className="w-12 h-12 rounded-none bg-accent/5 border border-accent/20 flex items-center justify-center mb-2">
                    {val.icon}
                  </div>
                  <h3 className="font-serif text-2xl text-white font-light tracking-wide">
                    {val.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed max-w-sm">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4 — Team */}
        <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col space-y-16">
          <div className="flex flex-col space-y-2 select-none">
            <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-mono">
              ATOR UTAMA KARYA
            </span>
            <h2 className="font-serif text-3.5xl md:text-5xl text-white font-light">
              Desainer & Penggerak Utama
            </h2>
          </div>

          {/* Grayscale on default, color hover photo grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {team.map((mbr) => (
              <div key={mbr.name} className="flex flex-col space-y-4 group">
                <div className="aspect-[3/4] overflow-hidden sharp-card bg-bg-dark relative">
                  <img
                    src={mbr.photo}
                    alt={mbr.name}
                    className="w-full h-full object-cover transition-all duration-700 filter grayscale group-hover:grayscale-0 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-base text-white tracking-wide font-medium">
                    {mbr.name}
                  </span>
                  <span className="text-xs text-accent uppercase tracking-wider font-sans font-light mt-1">
                    {mbr.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5 — Services List (Interactive simple hover text list) */}
        <section className="py-20 md:py-32 bg-bg-dark px-6 md:px-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-baseline">
            
            <div className="md:col-span-4 flex flex-col space-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-mono">
                CAKUPAN LAYANAN
              </span>
              <h2 className="font-serif text-3.5xl md:text-5xl text-white font-light leading-tight">
                Integrasi Layanan Menyeluruh
              </h2>
              <p className="text-xs text-text-muted leading-relaxed max-w-xs">
                Krona menawarkan integrasi tata rekayasa struktural dari rancangan konsepsual hingga proses finalisasi instalasi di lapangan.
              </p>
            </div>

            <div className="md:col-span-8 flex flex-col divide-y divide-accent/10 border-t border-b border-accent/10 w-full select-none">
              {servicesList.map((svc, idx) => (
                <div
                  key={svc}
                  className="group py-6 md:py-8 flex items-baseline gap-6 cursor-default transition-all duration-300 md:px-4 hover:bg-bg-light/40"
                >
                  <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                  <span className="font-serif text-lg md:text-2xl text-white group-hover:text-accent transition-all duration-500 hover:translate-x-2 block">
                    {svc}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </PageTransition>
  );
}
