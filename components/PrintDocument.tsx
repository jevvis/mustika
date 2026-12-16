'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { siteData } from '@/lib/data'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah.
 * 11 halaman A4 lanskap dengan irama visual: halaman gelap, hijau penuh, foto, motif gelombang dari situs,
 * dan huruf Oswald raksasa. Isi dari kamus yang sama dengan situs.
 */
const INK = '#0a0a0a'
const PAPER = '#f0f0f0'
const EM = '#ec4899'
const EMB = '#f472b6'
const EMD = '#be185d'
const EMX = '#3b0a24'
const G = '#db2777'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const TOTAL = 12
const PH = '209.6mm' // tinggi halaman
const WORK_PHOTO: Record<number, string> = { 5: '/galeri/work-5-1.jpg' }
const CERT_N = 16

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; children: ReactNode }) {
  return (
    <section className="pd-page" style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>DR. MUSTIKA</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

const Bleed = ({ x, w, children, style }: { x: string; w: string; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: '-13mm', width: w, height: PH, overflow: 'hidden', ...style }}>{children}</div>
)

// judul raksasa ala hero situs: SVG supaya gradien memudar tercetak bersih dan lebarnya pas
function Giant({ text, id, em, fade = 0.92, c1 = '#ec4899' }: { text: string; id: string; em: number; fade?: number; c1?: string }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.38" stopColor={c1} />
          <stop offset={fade} stopColor={c1} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Outline = ({ children, size, color = '#fff', style }: { children: ReactNode; size: string; color?: string; style?: CSSProperties }) => (
  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: size, lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.35mm ${color}`, ...style }}>{children}</span>
)

const Photo = ({ src, h, w, pos = 'center', fit = 'cover', style }: { src: string; h: string | number; w?: string | number; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w ?? '100%', height: h, objectFit: fit, objectPosition: pos, display: 'block', ...style }} />
)

const Label = ({ children, c = G }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)

export default function PrintDocument() {
  const { t, lang } = useLanguage()
  const dash = (s: string) => s.replace(/\s—\s/g, ' – ')

  // kartu pengalaman: foto bila ada, bila tidak blok hijau dengan nomor besar
  const WorkCard = ({ i, dark }: { i: number; dark: boolean }) => {
    const photo = WORK_PHOTO[i]
    return (
      <div>
        <div style={{ position: 'relative', marginBottom: '6mm' }}>
          <div style={{ position: 'absolute', left: '3mm', top: '3mm', right: '-3mm', bottom: '-3mm', background: EM, borderRadius: '5mm', opacity: dark ? 0.9 : 1 }} />
          {photo ? (
            <Photo src={photo} h="68mm" pos="center 45%" style={{ position: 'relative', borderRadius: '5mm' }} />
          ) : (
            <div style={{ position: 'relative', height: '68mm', borderRadius: '5mm', background: `linear-gradient(140deg, ${EM} 0%, ${EMD} 100%)`, overflow: 'hidden' }}>
              <Outline size="92pt" color="rgba(255,255,255,.75)" style={{ position: 'absolute', right: '4mm', bottom: '-3mm' }}>{String(i).padStart(2, '0')}</Outline>
              <p style={{ position: 'absolute', left: '5mm', top: '5mm', fontFamily: OSW, fontWeight: 600, fontSize: '16pt', color: '#fff', lineHeight: 1.1, maxWidth: '55mm' }}>{dash(t(`work.${i}.period`))}</p>
            </div>
          )}
          <span style={{ position: 'absolute', left: '4mm', top: '4mm', background: INK, color: '#fff', fontFamily: OSW, fontWeight: 600, fontSize: '13pt', padding: '1mm 4mm', borderRadius: 99, display: photo ? 'block' : 'none' }}>{String(i).padStart(2, '0')}</span>
        </div>
        <p style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 600, color: dark ? EMB : G, lineHeight: 1 }}>{dash(t(`work.${i}.period`))}</p>
        <h3 style={{ fontSize: '14pt', fontWeight: 800, marginTop: 6, lineHeight: 1.15 }}>{t(`work.${i}.inst`)}</h3>
        <p style={{ fontSize: '9pt', fontWeight: 700, color: dark ? '#fbcfe8' : MUTED, marginTop: 3, lineHeight: 1.35 }}>{t(`work.${i}.role`)} · {t(`work.${i}.loc`)}</p>
        <p style={{ fontSize: '9.8pt', lineHeight: 1.52, marginTop: 7, textAlign: 'justify', color: dark ? '#fdf2f8' : '#222' }}>{t(`work.${i}.desc`).split('|').join(' ')}</p>
        <p style={{ fontSize: '8pt', fontWeight: 700, lineHeight: 1.5, marginTop: 8, color: dark ? EMB : G }}>{t(`work.${i}.tags`).split('|').join('  ·  ')}</p>
      </div>
    )
  }

  const WorkHead = ({ dark, range }: { dark: boolean; range: string }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
      <div>
        <Label c={dark ? EMB : G}>{t('work.label')}</Label>
        <h2 style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('work.title')}</h2>
      </div>
      <p style={{ fontSize: '8.6pt', lineHeight: 1.5, maxWidth: '82mm', color: dark ? '#fce7f3' : '#444', marginBottom: 2 }}>{t('work.subtitle')}</p>
      <Outline size="46pt" color={dark ? EMB : EM}>{range}</Outline>
    </div>
  )

  const CertTile = ({ i, dark }: { i: number; dark: boolean }) => (
    <div>
      <div style={{ background: '#fff', padding: '2mm', transform: `rotate(${[-1.6, 1.1, -0.8, 1.4][(i - 1) % 4]}deg)`, boxShadow: '0 3mm 6mm rgba(0,0,0,.28)' }}>
        <Photo src={`/galeri/cert-${i}.jpg`} h="42mm" fit="contain" style={{ background: '#fff' }} />
      </div>
      <p style={{ fontSize: 6.6, letterSpacing: '0.16em', fontWeight: 800, color: dark ? EMB : G, marginTop: 8 }}>{t(`award.${i}.cat`)} · {t(`award.${i}.year`)}</p>
      <h3 style={{ fontSize: '9pt', fontWeight: 800, lineHeight: 1.25, marginTop: 2 }}>{t(`award.${i}.title`)}</h3>
      <p style={{ fontSize: '7.6pt', fontWeight: 700, color: dark ? '#fbcfe8' : MUTED, marginTop: 2, lineHeight: 1.3 }}>{t(`award.${i}.issuer`)}</p>
      <p style={{ fontSize: '7.6pt', lineHeight: 1.35, color: dark ? '#fdf2f8' : '#333', marginTop: 2 }}>{t(`award.${i}.desc`)}</p>
    </div>
  )

  const CertPage = ({ n, from, dark }: { n: number; from: number; dark: boolean }) => (
    <Page n={n} bg={dark ? `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)` : PAPER} color={dark ? '#fff' : INK} waves={dark ? { c: '#f9a8d4', o: 0.14 } : { c: '#0a0a0a', o: 0.06 }} footer={dark ? '#f9a8d4' : MUTED}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Label c={dark ? EMB : G}>{t('awards.label')}</Label>
          <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('awards.title')}</h2>
        </div>
        <p style={{ fontSize: '8.4pt', color: dark ? '#fce7f3' : '#444', maxWidth: '90mm', lineHeight: 1.5, textAlign: 'right' }}>{t('awards.sub')}</p>
        <Outline size="34pt" color={dark ? EMB : EM}>{String(from).padStart(2, '0')}–{String(from + 7).padStart(2, '0')}</Outline>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '9mm 8mm', marginTop: '7mm' }}>
        {Array.from({ length: 8 }, (_, k) => from + k).map((i) => <CertTile key={i} i={i} dark={dark} />)}
      </div>
    </Page>
  )

  return (
    <div className="print-doc" aria-hidden="true">
      {/* 1. Sampul */}
      <Page n={1} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(236, 72, 153,.62) 0%, rgba(236, 72, 153,.18) 48%, rgba(236, 72, 153,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>2026</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} c1={EMB} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '3mm', transform: 'translateX(-50%)', height: '134mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '84mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '32pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 2 }}>dr.<br />Mustika</p>
            <p style={{ fontSize: '9.6pt', lineHeight: 1.5, marginTop: 8, maxWidth: '78mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '74mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '20pt', fontWeight: 600, lineHeight: 1, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.6pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang */}
      <Page n={2} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }} footer="#3a3a3a">
        <Bleed x="-14mm" w="126mm" style={{ background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
        </Bleed>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '31pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 4 }}>{t('about.title')}</h2>
            <p style={{ fontSize: '9.6pt', lineHeight: 1.62, marginTop: 14, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '11pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 14, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)', color: '#fff' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {[['ipk', '7+'], ['medal', '5'], ['org', '16'], ['toefl', '4']].map(([k, v]) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{v}</p>
                  <p style={{ fontSize: 7.4, letterSpacing: '0.12em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '6mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '22mm' }}>{t('about.current.label')}</p>
              {[1, 2, 3].map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan (gelap, tiga kolom) */}
      <Page n={3} bg={INK} color="#fff" waves={{ c: EM, o: 0.14 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', right: '-30mm', top: '-40mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(236, 72, 153,.35) 0%, rgba(236, 72, 153,0) 68%)' }} />
        <div style={{ position: 'relative', zoom: 1.2 } as CSSProperties}>
          <Label c={EMB}>{t('education.label')}</Label>
          <h2 style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('education.title')}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '10mm' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ borderTop: `0.6mm solid ${EM}`, paddingTop: '6mm' }}>
                <Outline size="50pt" color={EMB}>{String(i).padStart(2, '0')}</Outline>
                <p style={{ fontFamily: OSW, fontSize: '22pt', fontWeight: 600, color: EMB, lineHeight: 1, marginTop: '5mm' }}>{dash(t(`education.${i}.period`))}</p>
                <h3 style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, lineHeight: 1.05, textTransform: 'uppercase', marginTop: 8 }}>{t(`education.${i}.institution`)}</h3>
                <p style={{ fontSize: '12pt', fontWeight: 700, color: '#fce7f3', marginTop: 6 }}>{t(`education.${i}.program`)}</p>
                <p style={{ fontSize: '9.4pt', fontWeight: 600, color: '#fbcfe8', marginTop: 3 }}>{t(`education.${i}.degree`)}</p>
                <p style={{ fontSize: '9.6pt', lineHeight: 1.55, marginTop: 10, color: '#e5e5e5', textAlign: 'justify' }}>{t(`education.${i}.desc`)}</p>
                <ul style={{ marginTop: 8, paddingLeft: 12, fontSize: '9pt', lineHeight: 1.5, listStyle: 'square', color: '#d4d4d4' }}>
                  {[1, 2, 3, 4].map((h) => (t(`education.${i}.h${h}`) ? <li key={h} style={{ marginBottom: 2 }}>{t(`education.${i}.h${h}`)}</li> : null))}
                </ul>
                <p style={{ fontSize: 7, letterSpacing: '0.16em', fontWeight: 800, color: '#f9a8d4', marginTop: 12 }}>{t(`education.${i}.footer`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 4. Pengalaman 1–3 */}
      <Page n={4} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.07 }}>
        <WorkHead dark={false} range="01–03" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '8mm' }}>
          {[1, 2, 3].map((k) => <WorkCard key={k} i={k} dark={false} />)}
        </div>
      </Page>

      {/* 5. Pengalaman 4–5 + foto profil */}
      <Page n={5} bg={`linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`} color="#fff" waves={{ c: '#f9a8d4', o: 0.14 }} footer="#f9a8d4">
        <WorkHead dark range="04–05" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '8mm' }}>
          {[4, 5].map((k) => <WorkCard key={k} i={k} dark />)}
          <div style={{ position: 'relative', borderRadius: '5mm', overflow: 'hidden', background: `linear-gradient(160deg, ${EM} 0%, ${EMD} 100%)`, height: '152mm' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: 0, transform: 'translateX(-50%)', height: '112mm', width: 'auto' }} />
            <div style={{ position: 'absolute', left: '6mm', top: '6mm', right: '6mm' }}>
              <Outline size="26pt" color="rgba(255,255,255,.85)">dr. Mustika</Outline>
              <p style={{ fontSize: '9pt', fontWeight: 700, color: '#fdf2f8', marginTop: 4 }}>{t('hero.role1')} · {t('hero.role2')}</p>
            </div>
          </div>
        </div>
      </Page>

      {/* 6. Kegiatan & penghargaan */}
      <Page n={6} bg={INK} color="#fff" waves={{ c: EM, o: 0.14 }} footer="#8a8a8a">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label c={EMB}>{t('proj.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('proj.title')}</h2>
          </div>
          <p style={{ fontSize: '8.6pt', lineHeight: 1.5, maxWidth: '90mm', color: '#cfcfcf', textAlign: 'right' }}>{t('proj.subtitle')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gridTemplateRows: '1fr 1fr', gap: '5mm', marginTop: '6mm', height: '152mm' }}>
          <div style={{ position: 'relative', borderRadius: '5mm', overflow: 'hidden', gridRow: '1 / span 2', background: '#222' }}>
            <Photo src="/galeri/proj-3-1.jpg" h="100%" pos="center 55%" style={{ position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0) 55%, rgba(10,10,10,.92) 100%)' }} />
            <div style={{ position: 'absolute', left: '6mm', right: '6mm', bottom: '5mm' }}>
              <p style={{ fontSize: 6.8, letterSpacing: '0.16em', fontWeight: 800, color: EMB }}>{t('proj.3.role')} · {t('proj.3.period')}</p>
              <h3 style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 700, lineHeight: 1.05, marginTop: 3, textTransform: 'uppercase' }}>{t('proj.3.inst')}</h3>
              <p style={{ fontSize: '9pt', lineHeight: 1.45, marginTop: 4, color: '#e5e5e5' }}>{t('proj.3.desc')}</p>
            </div>
          </div>
          <div style={{ position: 'relative', borderRadius: '5mm', overflow: 'hidden', background: '#222' }}>
            <Photo src="/galeri/proj-3-2.jpg" h="100%" pos="center 55%" style={{ position: 'absolute', inset: 0 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
            {[2, 1].map((i, idx) => (
              <div key={i} style={{ borderRadius: '5mm', padding: '5mm', background: idx === 0 ? EM : '#161616', border: idx === 0 ? 'none' : `1px solid ${EM}`, color: idx === 0 ? INK : '#fff', display: 'flex', flexDirection: 'column' }}>
                <p style={{ fontSize: 6.4, letterSpacing: '0.14em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{t(`proj.${i}.role`)} · {t(`proj.${i}.period`)}</p>
                <h3 style={{ fontFamily: OSW, fontSize: '11.5pt', fontWeight: 700, lineHeight: 1.1, marginTop: 3, textTransform: 'uppercase' }}>{t(`proj.${i}.inst`)}</h3>
                <p style={{ fontSize: '7.8pt', lineHeight: 1.42, marginTop: 4, opacity: 0.92 }}>{t(`proj.${i}.desc`).split('|')[0]}</p>
                <p style={{ fontSize: '7pt', fontWeight: 700, marginTop: 'auto', paddingTop: 3, opacity: 0.8 }}>{t(`proj.${i}.sub`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 7. Dokumentasi kegiatan */}
      <Page n={7} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }}>
        <Label>{t('proj.label')}</Label>
        <h2 style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{lang === 'en' ? 'Activity Documentation' : 'Dokumentasi Kegiatan'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(3, 1fr)', gap: '4mm', marginTop: '5mm', height: '156mm' }}>
          {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <div key={i} style={{ position: 'relative', borderRadius: '4mm', overflow: 'hidden', background: '#222', color: '#fff' }}>
              <Photo src={`/galeri/proj-${i}-1.jpg`} h="100%" pos="center" style={{ position: 'absolute', inset: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0) 40%, rgba(10,10,10,.92) 100%)' }} />
              <div style={{ position: 'absolute', left: '3.5mm', right: '3.5mm', bottom: '3mm' }}>
                <p style={{ fontSize: 6.2, letterSpacing: '0.12em', fontWeight: 800, color: EMB }}>{t(`proj.${i}.role`)} · {t(`proj.${i}.period`)}</p>
                <h3 style={{ fontFamily: OSW, fontSize: '10.5pt', fontWeight: 700, lineHeight: 1.12, marginTop: 2, textTransform: 'uppercase' }}>{t(`proj.${i}.inst`)}</h3>
              </div>
            </div>
          ))}
        </div>
      </Page>

      {/* 7. Organisasi */}
      <Page n={8} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.06 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 96mm', gap: '12mm', height: '100%' }}>
          <div>
            <Label>{t('org.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('org.title')}</h2>
            <div style={{ position: 'relative', marginTop: '8mm', paddingLeft: '11mm' }}>
              <div style={{ position: 'absolute', left: '2.2mm', top: '2mm', bottom: '4mm', width: '1mm', background: EM, borderRadius: 2 }} />
              {[1, 2, 3, 4].map((i) => (
                <div key={i} style={{ position: 'relative', marginBottom: '8mm' }}>
                  <span style={{ position: 'absolute', left: '-11mm', top: '1.5mm', width: '5.4mm', height: '5.4mm', borderRadius: '50%', background: INK, border: `1.2mm solid ${EM}` }} />
                  <p style={{ fontFamily: OSW, fontSize: '22pt', fontWeight: 700, color: G, lineHeight: 1 }}>{dash(t(`org.${i}.period`))}</p>
                  <h3 style={{ fontSize: '11.5pt', fontWeight: 800, marginTop: 5, lineHeight: 1.2 }}>{t(`org.${i}.inst`)}</h3>
                  <p style={{ fontSize: '9pt', fontWeight: 700, color: MUTED, marginTop: 2 }}>{t(`org.${i}.role`)} · {t(`org.${i}.loc`)}</p>
                  <p style={{ fontSize: '9.4pt', lineHeight: 1.5, marginTop: 4, color: '#222', maxWidth: '150mm' }}>{t(`org.${i}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', borderRadius: '6mm', overflow: 'hidden', color: '#fff', background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 70%, ${EMX} 100%)` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: 0, transform: 'translateX(-50%)', height: '118mm', width: 'auto' }} />
            <div style={{ position: 'absolute', left: '8mm', right: '8mm', top: '8mm' }}>
              <Outline size="54pt" color="rgba(255,255,255,.85)">IDI</Outline>
              <p style={{ fontSize: '9.4pt', fontWeight: 700, lineHeight: 1.35, marginTop: 6 }}>{t('org.1.inst')}</p>
              <p style={{ fontSize: '8.6pt', marginTop: 3, color: '#fdf2f8' }}>{t('org.1.role')} · {dash(t('org.1.period'))}</p>
            </div>
          </div>
        </div>
      </Page>

      {/* 8–9. Sertifikat */}
      <CertPage n={9} from={1} dark />
      <CertPage n={10} from={9} dark={false} />

      {/* 10. Kemampuan */}
      <Page n={11} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '124mm 1fr', gap: '12mm', height: '100%', zoom: 1.12 } as CSSProperties}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm', alignSelf: 'start' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('skills.title')}</h2>
            <p style={{ fontSize: '10.4pt', lineHeight: 1.5, marginTop: 9, color: '#f0f0f0', fontWeight: 600 }}>{t('skills.desc')}</p>
            {[1, 2].map((i) => (
              <div key={i} style={{ marginTop: '8mm' }}>
                <p style={{ fontSize: 7.6, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 4, color: '#d4d4d4' }}>{t(`skills.card${i}.desc`)}</p>
                <p style={{ fontSize: '8.8pt', lineHeight: 1.7, marginTop: 5, color: '#fff', fontWeight: 600 }}>
                  {t(`skills.card${i}.tags`).split('|').map((x, k, a) => <span key={x}>{x}{k < a.length - 1 ? <span style={{ color: EM }}> / </span> : null}</span>)}
                </p>
              </div>
            ))}
          </div>
          <div>
            <Label>{t('personal.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('personal.title')}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4mm 6mm', marginTop: '6mm' }}>
              {Array.from({ length: 9 }, (_, k) => k + 1).map((i) => (
                <div key={i} style={{ position: 'relative', paddingTop: '1mm' }}>
                  <Outline size="17pt" color={EM} style={{ display: 'block', marginBottom: 3 }}>{String(i).padStart(2, '0')}</Outline>
                  <p style={{ fontSize: '10pt', fontWeight: 800, lineHeight: 1.2, minHeight: '12mm', paddingBottom: 2 }}>{t(`personal.soft.${i}.t`)}</p>
                  <div style={{ borderTop: `2px solid ${EM}` }} />
                </div>
              ))}
            </div>
            <Label>{t('personal.hard.label')}</Label>
            <div style={{ marginTop: 5 }}>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ borderTop: '1px solid rgba(0,0,0,.22)', padding: '2.6mm 0' }}>
                  <p style={{ fontSize: '10pt', fontWeight: 800 }}>{t(`personal.sw.${i}.n`)}</p>
                  <p style={{ fontSize: '8.6pt', color: '#333', marginTop: 1 }}>{t(`personal.sw.${i}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* 11. Kontak */}
      <Page n={12} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(236, 72, 153,.6) 0%, rgba(236, 72, 153,.16) 50%, rgba(236, 72, 153,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '236mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} c1={EMB} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '125mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '125mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '128mm', display: 'grid', gap: '3mm' }}>
            {[
              ['EMAIL', siteData.email],
              ['WHATSAPP', siteData.phone],
              [t('contact.location'), siteData.location],
            ].map(([k, v], idx) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.8mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff' }}>
                <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</p>
                <p style={{ fontSize: '11.5pt', fontWeight: 700 }}>{v}</p>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '4mm', bottom: 0, height: '134mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
