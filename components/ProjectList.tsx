'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: '01',
    title: { id: "Dokter Praktik Mandiri", en: "Independent Practice Doctor" },
    description: { id: "Konsultasi medis umum, pemeriksaan fisik, diagnosis klinis, terapi, dan rujukan terstruktur bagi pasien rawat jalan.", en: "General medical consultations, physical examination, clinical diagnosis, therapy, and structured referrals for outpatients." },
    framework: "PRAKTEK DOKTER MANDIRI, 2022 — SEKARANG",
    techStack: ["Outpatient", "Referral"],
  },
  {
    number: '02',
    title: { id: "Dokter Umum, Puskesmas Taretta", en: "General Practitioner, Puskesmas Taretta" },
    description: { id: "Pelayanan rawat jalan, IGD, serta KIA/ANC dengan penerapan standar PPI dan program promotif-preventif.", en: "Outpatient, ER, and MCH/ANC services with IPC standards and promotive-preventive programs." },
    framework: "PUSKESMAS TARETTA, 2021 — SEKARANG",
    techStack: ["MCH / ANC", "IPC"],
  },
  {
    number: '03',
    title: { id: "Dokter Umum, Puskesmas Pattiro Mampu", en: "General Practitioner, Puskesmas Pattiro Mampu" },
    description: { id: "Poli rawat jalan umum, kegawatdaruratan dasar, rekam medis, dan skrining kesehatan masyarakat.", en: "General outpatient clinic, basic emergencies, medical records, and community health screening." },
    framework: "PUSKESMAS PATTIRO MAMPU, 2020 — 2021",
    techStack: ["General Clinic", "Screening"],
  },
  {
    number: '04',
    title: { id: "Dokter Umum, Klinik Kimia Farma", en: "General Practitioner, Klinik Kimia Farma" },
    description: { id: "Konsultasi kesehatan umum dan peresepan rasional berbasis bukti klinis, serta edukasi penggunaan obat.", en: "General health consultations and evidence-based rational prescribing, with medication education." },
    framework: "KLINIK KIMIA FARMA, 2020 — 2021",
    techStack: ["Prescribing", "Education"],
  },
  {
    number: '05',
    title: { id: "Dokter Internsip", en: "Internship Doctor" },
    description: { id: "Rotasi klinis di IGD, rawat inap, poliklinik rumah sakit, dan puskesmas di bawah supervisi dokter pendamping.", en: "Clinical rotations in the ER, inpatient ward, hospital outpatient clinic, and health center under a supervising doctor." },
    framework: "RSUD SIWA & PUSKESMAS MANIANGPAJO, 2019 — 2020",
    techStack: ["Internship", "Rotations"],
  },
  {
    number: '06',
    title: { id: "Penghargaan Penanggulangan COVID-19", en: "COVID-19 Response Award" },
    description: { id: "Sertifikat penghargaan atas dharma bakti dalam pencegahan, pengobatan, dan pengendalian COVID-19 (30 SKP).", en: "Certificate of appreciation for service in COVID-19 prevention, treatment, and control (30 SKP)." },
    framework: "IDI WILAYAH SULSEL-BAR, 6 NOVEMBER 2021",
    techStack: ["COVID-19", "IDI"],
  },
  {
    number: '07',
    title: { id: "Narasumber Seminar Perempuan & Anak", en: "Resource Speaker, Women & Children Seminar" },
    description: { id: "Narasumber pada Seminar Penyuluhan dan Pendidikan bagi Perempuan & Anak di Desa Ta'cipong.", en: "Resource speaker at the Counseling and Education Seminar for Women & Children in Ta'cipong Village." },
    framework: "DESA TA'CIPONG",
    techStack: ["Speaker", "Counseling"],
  },
  {
    number: '08',
    title: { id: "Pelatihan USG Obstetri dan PPI", en: "Obstetric Ultrasound and IPC Training" },
    description: { id: "Workshop USG Obstetri Dasar, Simposium USG ANC, dan Pelatihan PPI di FKTP (2024).", en: "Basic Obstetric Ultrasound Workshop, ANC Ultrasound Symposium, and IPC Training in primary care (2024)." },
    framework: "RSUP DR. WAHIDIN SUDIROHUSODO & BBPK MAKASSAR, 2024",
    techStack: ["Ultrasound", "IPC"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'CLINICAL PORTFOLIO' : 'PORTOFOLIO KLINIS'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Clinical Experience, Awards & Training' : 'Pengalaman Klinis, Penghargaan & Pelatihan'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A record of primary healthcare practice across an independent practice, health centers, and a clinic, plus awards and training.'
              : 'Rekam jejak pelayanan kesehatan primer di praktik mandiri, puskesmas, dan klinik, serta penghargaan dan pelatihan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
