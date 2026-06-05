/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import PageTransition from "../ui/PageTransition";
import { Mail, MapPin, Phone, Share2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    tipeProyek: "Residensial",
    pesan: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // Build the WhatsApp message payload dynamically
    const number = "628123456789"; // Fully valid Indonesia fictional agency WhatsApp line
    const text = `Halo PT. Krona Arsitektur Nusantara,%0A%0ASaya ingin berkonsultasi mengenai proyek pembangunan.%0A%0AData Klien:%0A- Nama: ${encodeURIComponent(
      formData.nama
    )}%0A- Email: ${encodeURIComponent(formData.email)}%0A- WhatsApp: ${encodeURIComponent(
      formData.whatsapp
    )}%0A- Jenis Proyek: ${encodeURIComponent(formData.tipeProyek)}%0A%0APesan:%0A"${encodeURIComponent(
      formData.pesan
    )}"%0A%0AApakah kita bisa menjadwalkan pertemuan awal? Terima kasih.`;

    const waUrl = `https://wa.me/${number}?text=${text}`;

    // Graceful delayed redirect mimicking high-end server processing
    setTimeout(() => {
      setIsSending(false);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 1200);
  };

  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight pt-28 pb-20 select-text">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
          
          {/* Left Column — Monolithic Form Panel */}
          <div className="flex flex-col space-y-8">
            <div className="flex flex-col space-y-2 select-none">
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-mono">
                MULAI KOLABORASI
              </span>
              <h1 className="font-serif text-3.5xl md:text-5xl text-white font-light">
                Konsultasikan Gagasan.
              </h1>
              <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed">
                Silakan isi formulir di bawah ini. Studio kami akan memproses detail informasi Anda dan menyambungkan Anda secara langsung menuju tim desainer utama kami via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-8 select-text">
              {/* Nama Field */}
              <div className="flex flex-col space-y-1.5 group relative">
                <label className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-sans font-medium group-focus-within:text-accent transition-colors">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="nama"
                  required
                  value={formData.nama}
                  onChange={handleChange}
                  placeholder="Ketik nama Anda di sini..."
                  className="bg-transparent text-white border-b border-white/20 focus:border-accent focus:outline-none py-2 text-sm md:text-base transition-colors placeholder:text-white/20 font-sans tracking-wide"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col space-y-1.5 group relative">
                <label className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-sans font-medium group-focus-within:text-accent transition-colors">
                  Alamat Surat Elektronik (Email)
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Ketik email aktif Anda..."
                  className="bg-transparent text-white border-b border-white/20 focus:border-accent focus:outline-none py-2 text-sm md:text-base transition-colors placeholder:text-white/20 font-sans tracking-wide"
                />
              </div>

              {/* WhatsApp Field */}
              <div className="flex flex-col space-y-1.5 group relative">
                <label className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-sans font-medium group-focus-within:text-accent transition-colors">
                  Nomor Handphone / WhatsApp
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890..."
                  className="bg-transparent text-white border-b border-white/20 focus:border-accent focus:outline-none py-2 text-sm md:text-base transition-colors placeholder:text-white/20 font-sans tracking-wide"
                />
              </div>

              {/* Jenis Proyek Dropdown */}
              <div className="flex flex-col space-y-1.5 group relative text-white">
                <label className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-sans font-medium group-focus-within:text-accent transition-colors">
                  Tipe / Cakupan Proyek
                </label>
                <select
                  name="tipeProyek"
                  value={formData.tipeProyek}
                  onChange={handleChange}
                  className="bg-bg-midnight border-b border-white/20 focus:border-accent focus:outline-none py-2 text-sm md:text-base transition-colors tracking-wide text-white block appearance-none"
                >
                  <option value="Residensial" className="bg-[#02060F] text-white">Residensial Premium (Vila, Mansion)</option>
                  <option value="Komersial" className="bg-[#02060F] text-white">Komersial (Kantor, Galeri, Toko)</option>
                  <option value="Publik" className="bg-[#02060F] text-white">Paviliun Publik / Sosial</option>
                  <option value="Interior" className="bg-[#02060F] text-white">Kurasi Interior Eksklusif</option>
                </select>
              </div>

              {/* Pesan Field */}
              <div className="flex flex-col space-y-1.5 group relative">
                <label className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-sans font-medium group-focus-within:text-accent transition-colors">
                  Detail / Deskripsi Singkat Gagasan
                </label>
                <textarea
                  name="pesan"
                  required
                  rows={4}
                  value={formData.pesan}
                  onChange={handleChange}
                  placeholder="Ceritakan rencana lokasi, perkiraan dimensi tapak, atau gagasan estetika yang Anda impikan..."
                  className="bg-transparent text-white border-b border-white/20 focus:border-accent focus:outline-none py-2 text-sm md:text-base transition-colors placeholder:text-white/20 font-sans tracking-wide resize-none"
                />
              </div>

              {/* Monolithic Send Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-accent hover:bg-white text-bg-midnight hover:text-bg-midnight font-sans text-xs uppercase tracking-[0.3em] font-medium py-4 transition-all duration-300 sharp-card flex items-center justify-center gap-2 select-none"
                >
                  {isSending ? "MENGHUBUNGKAN..." : "KIRIM VIA WHATSAPP →"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column — Corporate Info & Map Block */}
          <div className="flex flex-col space-y-10 w-full select-none md:sticky md:top-24">
            <div className="flex flex-col space-y-2">
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-mono">
                INFORMASI ATELIER
              </span>
              <h2 className="font-serif text-3xl text-white font-light">
                PT. Krona Arsitektur Nusantara
              </h2>
            </div>

            {/* Corporate Location Details */}
            <div className="flex flex-col space-y-4 text-xs md:text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-text-muted leading-relaxed">
                  Arsitektur Nusantara Building, Kawasan Mega Kuningan No. 10, Jakarta Selatan, 12950, Indonesia
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:info@krona.id" className="text-white hover:text-accent transition-colors font-sans">
                  info@krona.id
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-white font-sans">62 (21) 5051-2299</span>
              </div>
              <div className="flex items-center gap-4">
                <Share2 className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="https://instagram.com/krona_id" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent transition-colors font-sans">
                  @krona_id
                </a>
              </div>
            </div>

            {/* Google Map Embed Container (borderless, 300px height, non-LCP blocking) */}
            <div className="relative w-full h-[300px] border border-accent/10 sharp-card overflow-hidden">
              <iframe
                id="contact-map"
                title="Office Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.253816669931!2d106.82736291533256!3d-6.223610995494916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3fb4ef46299%3A0xe744dfd4ee27f4da!2sMega%20Kuningan!5e0!3m2!1sid!2sid!4v1655000000000!5m2!1sid!2sid"
                className="w-full h-full border-0 grayscale invert brightness-90 contrast-[120%]"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
