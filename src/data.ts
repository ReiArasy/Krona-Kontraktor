/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Project = {
  slug: string;
  title: string;
  category: 'Residensial' | 'Komersial' | 'Publik' | 'Interior';
  year: string;
  location: string;
  status: 'Selesai' | 'Dalam Pengerjaan' | 'Konsep';
  cover: string;           // path or CDN URL to cover image
  images: string[];        // paths or CDN URLs to detail images
  description: string;     // lead paragraph
  body: string;            // full narrative
  quote?: string;          // optional pullquote
  featured: boolean;
  nextSlug?: string;       // for "Next Project" section
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  cover: string;
  excerpt: string;
  body: string;
};

export const projects: Project[] = [
  {
    slug: "mansion-nusantara-kemang",
    title: "Mansion Nusantara Kemang",
    category: "Residensial",
    year: "2024",
    location: "Jakarta Selatan",
    status: "Selesai",
    cover: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Hunian eksklusif di Kemang yang menggabungkan struktur beton monolitik, ventilasi silang alami, dan keteduhan tropis modern.",
    body: "Mansion Nusantara Kemang berdiri sebagai wujud penataan ruang yang memprioritaskan privasi sekaligus keterbukaan terhadap alam. Kami mengeliminasi sekat-sekat konvensional demi menciptakan sirkulasi udara yang lapang. Material beton mentah (raw concrete) dipadukan dengan aksen kayu jati berlapis emas matte, memberikan gradasi warna mulia di bawah pencahayaan senja yang dramatis.",
    quote: "Desain ini melampaui estetika hunian mewah biasa; ia adalah perlindungan jiwa di tengah dinamika megapolitan.",
    featured: true,
    nextSlug: "atelier-krona-office-cbd"
  },
  {
    slug: "atelier-krona-office-cbd",
    title: "Atelier Krona Office CBD",
    category: "Komersial",
    year: "2024",
    location: "Jakarta Pusat",
    status: "Selesai",
    cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Kantor pusat korporat bergaya brutalist premium yang memancarkan kekuatan, kejujuran struktural, dan koneksi visual tanpa celah.",
    body: "Mengambil inspirasi dari ritme vertikal pencakar langit Jakarta, Atelier Krona Office bertumpu pada kolom-kolom baja ekspos dan dinding kaca masif berpencegah radiasi termal matahari. Area fungsional dirancang dengan modular fleksibel yang mendefinisikan ulang batas antara ruang kolaborasi dan area kerja berfokus tinggi. Di malam hari, pencahayaan linier keemasan menerangi wajah fasad strukturalnya.",
    quote: "Kekuatan sejati lahir dari materialitas yang jujur dan kejernihan proporsi.",
    featured: true,
    nextSlug: "muse-of-nusantara"
  },
  {
    slug: "muse-of-nusantara",
    title: "Muse of Nusantara Pavilion",
    category: "Publik",
    year: "2025",
    location: "Yogyakarta",
    status: "Dalam Pengerjaan",
    cover: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Ruang kontemplasi publik berupa pavilion semi-terbuka yang menjembatani warisan budaya nusantara dengan arsitektural kontemporer.",
    body: "Dikonsepkan sebagai monumen kontemplatif, Muse of Nusantara mengapung di atas kolam air reflektif. Pengunjung berjalan menyusuri selasar labirin yang mengarahkan pandangan ke kubah geometri terbuka, menangkap pergerakan cahaya matahari sepanjang hari. Material yang digunakan berupa batu andesit lokal berpadu kuningan emas murni pada bagian ornamen kisi-kisi penapis cahaya.",
    quote: "Ruang publik bukan sekadar titik berkumpul, melainkan panggung tempat memori kolektif dirayakan.",
    featured: true,
    nextSlug: "midnight-gold-lounge"
  },
  {
    slug: "midnight-gold-lounge",
    title: "Midnight Gold Lounge",
    category: "Interior",
    year: "2023",
    location: "Bandung",
    status: "Selesai",
    cover: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6a2806647f81?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Restorasi interior ruang santai premium berpalet warna deep midnight blue dan aksen emas mulia yang memikat panca indera.",
    body: "Lounge eksklusif ini didesain sebagai instalasi interior eksperiensial. Seluruh dinding dilapisi beludru midnight blue bertekstur redup, berpasangan harmonis dengan aksen kuningan polesan emas kilap dan marmer hitam berurat emas. Pencahayaan diatur mengalun hangat, menekankan keintiman percakapan di setiap sudut sofa melingkar.",
    quote: "Kegelapan malam yang tenang bersanding dengan pancaran fajar keemasan.",
    featured: false,
    nextSlug: "villa-cliffside-uluwatu"
  },
  {
    slug: "villa-cliffside-uluwatu",
    title: "Villa Cliffside Uluwatu",
    category: "Residensial",
    year: "2025",
    location: "Bali",
    status: "Konsep",
    cover: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Resor vila mewah di puncak tebing yang terintegrasi secara organik dengan batuan kapur pesisir galian setempat.",
    body: "Berdiri anggun di ujung tebing Uluwatu, vila ini memproyeksikan kantilever beton sepanjang 8 meter ke arah laut lepas. Kolam renang tanpa batas (infinity pool) berwarna biru gelap bersejajar dengan horison samudra. Pada struktur internalnya, panel kaca geser setinggi 4 meter memungkinkan angin laut bersikulasi bebas tanpa sekat termal.",
    quote: "Arsitektur tidak boleh bersaing dengan tebing dan lautan; ia harus menjadi perpanjangan alami darinya.",
    featured: false,
    nextSlug: "mansion-nusantara-kemang"
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "manifestasi-minimalisme-tropis",
    title: "Manifestasi Minimalisme di Bawah Sinar Tropis",
    category: "Kritik Arsitektur",
    date: "14 Mei 2026",
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    excerpt: "Bagaimana arsitektur modern merespons intensitas cahaya matahari khatulistiwa tanpa kehilangan kesederhanaan geometrisnya.",
    body: "Arsitektur tropis tidak perlu dipenuhi oleh dekorasi yang berlebihan untuk menangkal panas. Melalui studi yang cermat terhadap posisi lintasan matahari, kita dapat memanipulasi bayangan struktural sebagai elemen dekoratif alami. Dengan mengadopsi palet warna deep midnight blue dan aksen gold, bangunan memantulkan kemurnian visual sekaligus menyerap kehangatan lanskap kita secara proporsional."
  },
  {
    slug: "kejujuran-material-beton-dan-emas",
    title: "Kejujuran Material: Pertemuan Fungsional Beton & Mulianya Emas",
    category: "Wawasan Desain",
    date: "02 April 2026",
    cover: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    excerpt: "Sebuah telaah mendalam mengenai kontradiksi estetis beton brutalist mentah dengan kehalusan detail logam berlapis emas.",
    body: "Ada harmoni luar biasa ketika dua material bertolak belakang disandingkan. Beton brut mewakili keabadian, berat, dan fungsionalitas murni yang apa adanya. Sementara itu, sentuhan logam kuningan emas melambangkan kemewahan, kepresisian, dan detail seni halus. Penggabungan keduanya mendefinisikan filosofi pengerjaan Atelier Krona: kokoh namun intim."
  }
];
