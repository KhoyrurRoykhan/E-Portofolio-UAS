// src/page/ModelGuru.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  BookOpen,
  Heart,
  Brain,
  Shield,
  Star,
  Compass,
  Lightbulb,
  Sparkles,
  Award,
  Users,
  Zap,
  Feather,
} from 'lucide-react';

const ModelGuru = () => {
  // Filosofi Mengajar - 3 Paragraf
  const filosofi = [
    {
      paragraf: `Setiap anak adalah pembelajar unik dengan potensi yang menunggu untuk ditemukan dan dikembangkan. Sebagai calon guru Informatika, saya meyakini bahwa pendidikan bukanlah proses "mengisi ember kosong", melainkan "menyalakan api" membangkitkan rasa ingin tahu, kreativitas, dan kemampuan berpikir kritis siswa. Keyakinan ini sejalan dengan teori Konstruktivisme Piaget dan Vygotsky yang menekankan bahwa pengetahuan dibangun secara aktif oleh siswa melalui pengalaman langsung dan interaksi sosial. Saya percaya bahwa guru berperan sebagai fasilitator yang menyediakan lingkungan belajar yang aman, menantang, dan bermakna, di mana siswa dapat mengeksplorasi, bereksperimen, dan menemukan pengetahuan mereka sendiri.`,
    },
    {
      paragraf: `Dalam konteks pembelajaran Informatika di era digital, saya berpegang pada prinsip "pembelajaran berbasis proyek" (Project-Based Learning) yang dikembangkan oleh John Dewey dan diterapkan secara spiral oleh para pendidik modern. Saya meyakini bahwa siswa belajar paling efektif ketika mereka terlibat dalam tugas-tugas autentik yang relevan dengan kehidupan mereka, seperti membuat game sederhana atau animasi interaktif dengan Scratch. Pendekatan ini tidak hanya mengajarkan keterampilan teknis, tetapi juga mengembangkan computational thinking, kolaborasi, dan kemampuan pemecahan masalah. Saya juga terinspirasi oleh filosofi Ki Hajar Dewantara Ing ngarsa sung tuladha (memberi teladan), ing madya mangun karsa (membangun kemauan), tut wuri handayani (memberi dorongan) yang mengingatkan saya bahwa guru harus hadir sebagai teladan, fasilitator, dan pendorong bagi siswa.`,
    },
    {
      paragraf: `Nilai-nilai yang paling saya junjung dalam praktik mengajar adalah empati, inklusivitas, dan keberpihakan pada siswa. Saya percaya bahwa setiap siswa berhak mendapatkan pendidikan yang berkualitas tanpa memandang latar belakang atau kemampuan awal mereka. Hal ini mendorong saya untuk selalu menerapkan pembelajaran berdiferensiasi, memberikan scaffolding yang sesuai, dan menciptakan ruang bagi siswa untuk belajar sesuai dengan kecepatan dan gaya belajar masing-masing. Pengalaman PPL Terbimbing mengajarkan saya bahwa kegagalan teknis (seperti lab tidak tersedia atau koneksi internet buruk) bukanlah hambatan untuk tetap memberikan pembelajaran yang bermakna. Justru di situlah kreativitas guru diuji untuk terus beradaptasi dan mencari solusi terbaik demi siswa. Saya berkomitmen untuk menjadi guru yang terus belajar, rendah hati, dan selalu mengutamakan kepentingan siswa dalam setiap keputusan yang saya ambil.`,
    },
  ];

  const misi = [
    {
      ikon: <Target size={32} className="text-red-600" />,
      judul: 'Misi Utama',
      deskripsi:
        'Menjadi guru profesional yang tidak hanya mentransfer ilmu, tetapi juga membangun karakter, kreativitas, dan daya pikir kritis siswa di era digital.',
    },
    {
      ikon: <Compass size={32} className="text-rose-500" />,
      judul: 'Arah Pengembangan',
      deskripsi:
        'Mengintegrasikan teknologi pendidikan secara bijak, menciptakan pembelajaran yang inklusif, dan menanamkan nilai-nilai lokal dalam setiap praktik mengajar.',
    },
    {
      ikon: <Lightbulb size={32} className="text-red-400" />,
      judul: 'Inspirasi',
      deskripsi:
        'Terinspirasi oleh guru-guru teladan yang mampu mengubah tantangan menjadi peluang, saya ingin menjadi pendidik yang selalu belajar dan beradaptasi.',
    },
  ];

  const kompetensi = [
    {
      ikon: <BookOpen size={28} className="text-rose-500" />,
      label: 'Kompetensi Pedagogik',
      detail:
        'Menguasai teori belajar dan prinsip pembelajaran yang mendidik, mampu menyusun RPP berdiferensiasi, dan melaksanakan penilaian autentik.',
    },
    {
      ikon: <Brain size={28} className="text-red-600" />,
      label: 'Kompetensi Profesional',
      detail:
        'Menguasai materi Informatika secara mendalam, termasuk pemrograman dan computational thinking, serta mampu mengaitkannya dengan kehidupan nyata.',
    },
    {
      ikon: <Heart size={28} className="text-red-400" />,
      label: 'Kompetensi Sosial',
      detail:
        'Berkomunikasi efektif dengan siswa, rekan sejawat, orang tua, dan masyarakat; mampu bekerja sama dalam tim serta menghargai keberagaman.',
    },
    {
      ikon: <Shield size={28} className="text-rose-600" />,
      label: 'Kompetensi Kepribadian',
      detail:
        'Menjadi teladan bagi siswa: jujur, disiplin, bertanggung jawab, sabar, dan memiliki etos kerja tinggi.',
    },
  ];

  const karakter = [
    { ikon: <Sparkles size={24} className="text-rose-400" />, sifat: 'Kreatif & Inovatif' },
    { ikon: <Star size={24} className="text-red-400" />, sifat: 'Empati & Peduli' },
    { ikon: <Shield size={24} className="text-rose-500" />, sifat: 'Tangguh & Pantang Menyerah' },
    { ikon: <Heart size={24} className="text-red-400" />, sifat: 'Berintegritas' },
    { ikon: <Compass size={24} className="text-rose-500" />, sifat: 'Adaptif & Fleksibel' },
    { ikon: <Target size={24} className="text-red-500" />, sifat: 'Berorientasi pada Siswa' },
    { ikon: <Users size={24} className="text-rose-400" />, sifat: 'Kolaboratif' },
    { ikon: <Feather size={24} className="text-red-400" />, sifat: 'Reflektif' },
  ];

  const teoriPendukung = [
    {
      ikon: <Brain size={24} className="text-red-500" />,
      nama: 'Konstruktivisme (Piaget & Vygotsky)',
      deskripsi: 'Pengetahuan dibangun secara aktif melalui pengalaman dan interaksi sosial.',
    },
    {
      ikon: <BookOpen size={24} className="text-rose-500" />,
      nama: 'Project-Based Learning (John Dewey)',
      deskripsi: 'Pembelajaran melalui tugas autentik yang relevan dengan kehidupan siswa.',
    },
    {
      ikon: <Heart size={24} className="text-red-400" />,
      nama: 'Ki Hajar Dewantara',
      deskripsi: 'Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani.',
    },
    {
      ikon: <Target size={24} className="text-rose-500" />,
      nama: 'Pembelajaran Berdiferensiasi (Tomlinson)',
      deskripsi: 'Menyesuaikan pembelajaran dengan kebutuhan dan gaya belajar siswa.',
    },
    {
      ikon: <Zap size={24} className="text-red-400" />,
      nama: 'Computational Thinking (Wing)',
      deskripsi: 'Kemampuan memecahkan masalah dengan cara yang terstruktur dan logis.',
    },
    {
      ikon: <Award size={24} className="text-rose-500" />,
      nama: 'Scaffolding (Bruner)',
      deskripsi: 'Memberikan dukungan bertahap yang dilepaskan seiring kemandirian siswa.',
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } },
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="w-full min-h-screen bg-[#FFF5F5] relative overflow-hidden">
      {/* Header - Merah */}
      <section className="relative w-full bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-300/40 rounded-full mix-blend-overlay filter blur-3xl floating-shape"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300/30 rounded-full mix-blend-overlay filter blur-3xl floating-shape-delayed"></div>
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] z-0"></div>
        <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-white leading-tight tracking-tight"
          >
            Filosofi Mengajar
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto"
          >
            Prinsip, keyakinan, dan nilai yang mendasari praktik pengajaran sebagai guru profesional.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" className="w-full h-auto">
            <path fill="#FFF5F5" d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,74.7C672,75,768,53,864,42.7C960,32,1056,32,1152,37.3C1248,43,1344,53,1392,58.7L1440,64L1440,100L0,100Z" />
          </svg>
        </div>
      </section>

      {/* Konten */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        {/* Filosofi Mengajar - 3 Paragraf */}
        <motion.section
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Feather size={36} className="text-red-600" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center">
              Filosofi Mengajar
            </h2>
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 mx-auto mb-10 rounded-full"></div>
          <div className="space-y-6">
            {filosofi.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover rounded-[2rem] p-6 md:p-8 border-l-4 border-red-400 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-sm">
                      {idx + 1}
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    {item.paragraf}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Teori Pendukung */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4 flex items-center justify-center gap-3">
            <BookOpen size={36} className="text-red-600" />
            Teori & Konsep Pendukung
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 mx-auto mb-10 rounded-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teoriPendukung.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card glass-card-hover rounded-[2rem] p-6 text-center transition-all duration-300"
              >
                <div className="flex justify-center mb-3">{item.ikon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.nama}</h3>
                <p className="text-sm text-gray-600">{item.deskripsi}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Misi */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4 flex items-center justify-center gap-3">
            <Target size={36} className="text-red-600" />
            Misi & Arah Pengembangan
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 mx-auto mb-10 rounded-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {misi.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card glass-card-hover rounded-[2.5rem] p-8 text-center transition-all duration-300"
              >
                <div className="flex justify-center mb-4">{item.ikon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.judul}</h3>
                <p className="text-gray-600">{item.deskripsi}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Kompetensi */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4 flex items-center justify-center gap-3">
            <BookOpen size={36} className="text-red-600" />
            Kompetensi yang Dibangun
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 mx-auto mb-10 rounded-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {kompetensi.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="glass-card glass-card-hover rounded-[2.5rem] p-8 transition-all duration-300 flex gap-6 items-start"
              >
                <div className="p-3 rounded-xl bg-white/50 backdrop-blur-md shadow-sm">{item.ikon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.label}</h3>
                  <p className="text-gray-600">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Karakter */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4 flex items-center justify-center gap-3">
            <Heart size={36} className="text-red-600" />
            Karakter yang Ingin Ditanamkan
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 mx-auto mb-10 rounded-full"></div>
          <div className="flex flex-wrap justify-center gap-4">
            {karakter.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover rounded-full px-6 py-3 flex items-center gap-3 shadow-md"
              >
                {item.ikon}
                <span className="font-medium text-gray-800">{item.sifat}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Kutipan Penutup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 glass-card rounded-[2.5rem] p-8 md:p-10 text-center"
        >
          <Target size={36} className="text-red-400 mx-auto mb-4" />
          <p className="text-xl md:text-2xl italic font-light text-gray-800 leading-relaxed max-w-3xl mx-auto">
            “Pendidikan harus membuat orang berpikir dan merasa.”
          </p>
          <p className="mt-6 text-red-600 font-semibold">— Ki Hajar Dewantara</p>
          <div className="mt-6 pt-6 border-t border-gray-200/60 max-w-sm mx-auto">
            <p className="text-sm text-gray-500 italic">
              "Guru bukanlah satu-satunya sumber belajar, tetapi jembatan yang menghubungkan siswa dengan dunia pengetahuan."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-gray-900/90 backdrop-blur-md text-gray-300 py-8 text-center text-sm md:text-base mt-12">
        <div className="max-w-4xl mx-auto px-6">
          <p className="opacity-80">
            © 2026 — E-Portfolio PPG Calon Guru - Khoynur Roykhan | Universitas Lambung Mangkurat | PPL Terbimbing
          </p>
          <p className="mt-1 text-xs opacity-60">Menjadi guru profesional, berawal dari praktik yang bermakna.</p>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .floating-shape {
          animation: float 8s ease-in-out infinite;
        }
        .floating-shape-delayed {
          animation: float 10s ease-in-out infinite;
          animation-delay: 3s;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.04);
        }
        .glass-card-hover:hover {
          background: rgba(255, 255, 255, 0.8);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </div>
  );
};

export default ModelGuru;