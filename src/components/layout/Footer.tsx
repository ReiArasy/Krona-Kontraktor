/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="bg-bg-midnight border-t border-accent/10 py-16 px-6 md:px-12 text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand identity */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <span className="font-sans font-bold text-white uppercase tracking-[0.25em] text-sm">
            PT. KRONA ARSITEKTUR NUSANTARA
          </span>
          <p className="font-serif text-lg italic text-[#D4AF37] max-w-sm">
            "Membentuk Ruang. Membangun Visi."
          </p>
          <p className="text-xs text-text-muted max-w-sm leading-relaxed">
            Krona adalah studio kurator ruang yang mengintegrasikan kejujuran sosiologis, kemegahan struktural, dan detail material ke dalam manifestasi arsitektur bertaraf internasional.
          </p>
        </div>

        {/* Sitemap */}
        <div className="flex flex-col space-y-4">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
            Navigasi
          </span>
          <nav className="flex flex-col space-y-2 text-xs uppercase tracking-wider">
            <a href="#/" className="hover:text-white transition-colors duration-300">Home</a>
            <a href="#/projects" className="hover:text-white transition-colors duration-300">Projects</a>
            <a href="#/about" className="hover:text-white transition-colors duration-300">About</a>
            <a href="#/blog" className="hover:text-white transition-colors duration-300">Blog</a>
            <a href="#/contact" className="hover:text-white transition-colors duration-300">Contact</a>
          </nav>
        </div>

        {/* Contact info */}
        <div className="flex flex-col space-y-4">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
            Atelier Jakarta
          </span>
          <div className="text-xs flex flex-col space-y-2 leading-relaxed">
            <p>
              Arsitektur Nusantara Building,<br />
              Kawasan Mega Kuningan No. 10,<br />
              Jakarta Selatan, Indonesia
            </p>
            <p className="pt-2">
              <span className="text-text-muted">Email:</span>{" "}
              <a href="mailto:info@krona.id" className="hover:text-white transition-colors text-slate-300">
                info@krona.id
              </a>
            </p>
            <p>
              <span className="text-text-muted">Instagram:</span>{" "}
              <a href="https://instagram.com/krona_id" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors text-slate-300">
                @krona_id
              </a>
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-text-muted">
        <div>
          &copy; {new Date().getFullYear()} PT. Krona Arsitektur Nusantara. All rights reserved.
        </div>
        <div className="mt-4 sm:mt-0 font-mono text-accent">
          MANIFESTO VISUAL_V01
        </div>
      </div>
    </footer>
  );
}
