import { TrackDefinition } from '../types/domain';

/**
 * AP–YKS Üniversite Rehberi — Lise öğrencileri için 10 dengeli akademik alan kümesi.
 * SAY (6), EA (3) ve SÖZ/DİL (1) puan türlerini birlikte kapsar.
 */
export const TRACKS: TrackDefinition[] = [
  {
    id: 'cs_software_modeling',
    name: 'Bilgisayar Bilimi, Yazılım & Yapay Zekâ',
    shortName: 'CS / Yazılım / AI',
    phase: 1,
    description:
      'Yazılım mühendisliği, yapay zekâ, veri bilimi, bilgisayar grafikleri, siber güvenlik ve algoritmik sistemler.',
    exampleCareers: [
      'Yazılım & Sistem Mimarisi',
      'Yapay Zekâ & Veri Bilimi',
      'Bilgisayar Grafikleri & Simülasyon',
      'Siber Güvenlik / Otonom Sistemler',
    ],
    keyCourseIds: [
      'math_ap_calc_bc_l11',
      'cs_ap_csa',
      'sci_ap_fizik_c_mech',
      'math_lamc',
      'math_m5',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'core_engineering_cad',
    name: 'Makine, Elektrik, Malzeme & Mekatronik Mühendisliği',
    shortName: 'Çekirdek Mühendislik',
    phase: 1,
    description:
      'Makine, elektrik-elektronik, mekatronik, robotik, havacılık-uzay, endüstri ve ileri malzeme mühendisliği.',
    exampleCareers: [
      'Makine & CAD/CAE Tasarım',
      'Mekatronik & Robotik',
      'Elektrik-Elektronik & Gömülü Sistemler',
      'Malzeme Bilimi & Havacılık',
    ],
    keyCourseIds: [
      'math_ap_calc_bc_l11',
      'sci_ap_fizik_c_mech',
      'sci_ap_fizik_c_em',
      'sci_fizik2',
      'math_lamc',
      'sci_elektronik',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'design_3d_industrial',
    name: 'Mimarlık, 3B Modelleme & Endüstriyel Tasarım',
    shortName: 'Mimarlık / 3B Tasarım',
    phase: 1,
    description:
      'Mimarlık, endüstriyel/ürün tasarımı, mühendislik tasarımı, iç mimarlık, dijital modelleme ve portfolyo odaklı görsel tasarım.',
    exampleCareers: [
      'Mimarlık & Kentsel Tasarım',
      'Endüstriyel Ürün Tasarımı',
      'Mühendislik Tasarımı (Design Eng.)',
      '3B Modelleme & Prototipleme',
    ],
    keyCourseIds: [
      'art_ap_3d',
      'art_ap_2d',
      'art_ap_cizim',
      'art_resim',
      'art_seramik',
      'art_grafik',
      'sci_biyotasarim',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'biomed_medtech',
    name: 'Biyomedikal Mühendisliği & Biyomühendislik',
    shortName: 'Biyomedikal / Biyomüh.',
    phase: 1,
    description:
      'Tıbbi cihazlar, biyomekanik, tıbbi görüntüleme modellemesi, biyomalzeme ve doku mühendisliği.',
    exampleCareers: [
      'Tıbbi Cihaz & Donanım Ar-Ge',
      'Biyomekanik & Biyomodel',
      'Biyomalzeme & Doku Müh.',
      'Biyomühendislik Sistemleri',
    ],
    keyCourseIds: [
      'math_ap_calc_bc_l11',
      'sci_ap_fizik_c_mech',
      'sci_ap_bio',
      'sci_biyotasarim',
      'sci_elektronik',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'molbio_compbio',
    name: 'Moleküler Biyoloji, Genetik & Temel Bilimler',
    shortName: 'MolBiyo / Temel Bilimler',
    phase: 1,
    description:
      'Moleküler biyoloji, genetik, biyoinformatik, kimya, fizik, matematik ve biyoteknoloji laboratuvar/hesaplamalı araştırmaları.',
    exampleCareers: [
      'Genetik & Biyoteknoloji Ar-Ge',
      'Hesaplamalı Biyoloji & Biyoinformatik',
      'Kimya / Fizik / Matematik Araştırmacı',
      'Genomik Veri Bilimi',
    ],
    keyCourseIds: [
      'sci_ap_bio',
      'sci_mol_bio',
      'sci_ap_kimya',
      'cs_ap_csa',
      'math_ap_stats',
      'sci_kimya3',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'medicine_health',
    name: 'Tıp, Diş Hekimliği & Sağlık Bilimleri',
    shortName: 'Tıp / Diş / Sağlık',
    phase: 1,
    description:
      'Klinik tıp, diş hekimliği, eczacılık ve sağlık bilimleri (Türkiye YKS SAY, İtalya IMAT, İngiltere UCAT/AP Bio & Chem).',
    exampleCareers: [
      'Tıp Doktoru (MD / MBBS)',
      'Diş Hekimliği',
      'Eczacılık & Farmakoloji',
      'Klinik Araştırma',
    ],
    keyCourseIds: [
      'sci_ap_bio',
      'sci_bio2',
      'sci_ap_kimya',
      'sci_kimya2',
      'sci_insan_hastaliklari',
    ],
    yksScoreType: 'SAY',
  },
  {
    id: 'econ_business_finance',
    name: 'Ekonomi, İşletme, Finans & Yönetim',
    shortName: 'Ekonomi / İşletme / Finans',
    phase: 1,
    description:
      'Ekonomi, finans, işletme, veri analitiği, girişimcilik ve ekonometri (YKS EA, Bocconi, LSE, Hollanda & ABD).',
    exampleCareers: [
      'Ekonomist & Kamu Politikası',
      'Yatırım Bankacılığı & Finans',
      'Strateji Danışmanlığı & Yönetim',
      'Ekonometri / İş Analitiği',
    ],
    keyCourseIds: [
      'soc_ap_econ',
      'math_ap_calc_bc_l11',
      'math_ap_calc_ab',
      'math_ap_stats',
      'soc_ap_biz_fin',
      'soc_ekonomi',
    ],
    yksScoreType: 'EA',
  },
  {
    id: 'law_ir_politics',
    name: 'Hukuk, Siyaset Bilimi & Uluslararası İlişkiler',
    shortName: 'Hukuk / Siyaset / Uİ',
    phase: 1,
    description:
      'Hukuk fakülteleri, uluslararası ilişkiler, siyaset bilimi, kamu politikası ve Avrupa çalışmaları (YKS EA, LNAT, Sciences Po, Leiden).',
    exampleCareers: [
      'Avukat / Kurumsal & Uluslararası Hukuk',
      'Diplomasi & Uluslararası İlişkiler',
      'Siyaset Bilimi & Kamu Politikası',
      'AB / İnsan Hakları Uzmanı',
    ],
    keyCourseIds: [
      'eng_ap_lang',
      'soc_ap_comp_gov',
      'soc_ap_euro',
      'soc_ap_world',
      'eng_ap_research',
      'tde_yks',
    ],
    yksScoreType: 'EA',
  },
  {
    id: 'psychology_cogsci',
    name: 'Psikoloji, Sinirbilim & Bilişsel Bilimler',
    shortName: 'Psikoloji / Bilişsel Bilim',
    phase: 1,
    description:
      'Psikoloji, bilişsel bilimler, davranışsal ekonomi, kullanıcı deneyimi ve nöropsikoloji (YKS EA, Hollanda, UK & ABD).',
    exampleCareers: [
      'Klinik / Deneysel Psikolog',
      'Bilişsel Bilim & İnsan Faktörleri',
      'Davranışsal Ekonomi / UX',
      'Örgüt Psikolojisi',
    ],
    keyCourseIds: [
      'soc_ap_psych',
      'soc_psikoloji',
      'math_ap_stats',
      'sci_ap_bio',
      'soc_sosyoloji',
    ],
    yksScoreType: 'EA',
  },
  {
    id: 'humanities_arts_media',
    name: 'Beşeri Bilimler, Edebiyat, Medya & Güzel Sanatlar',
    shortName: 'Sözel / Medya / Sanat',
    phase: 1,
    description:
      'Edebiyat, tarih, felsefe, sosyoloji, sinema-medya, gazetecilik ve güzel sanatlar (YKS SÖZ/DİL, portfolyo & AP Capstone).',
    exampleCareers: [
      'Sinema, İletişim & Yeni Medya',
      'Tarih, Felsefe & Sosyoloji',
      'Edebiyat, Çeviri & Yayıncılık',
      'Güzel Sanatlar & Küratörlük',
    ],
    keyCourseIds: [
      'eng_ap_lit',
      'eng_ap_lang',
      'eng_sinema1',
      'soc_ap_euro',
      'art_ap_sanat_tarihi',
      'art_ap_cizim',
      'art_ap_2d',
    ],
    yksScoreType: 'SOZ',
  },
];

export const PLANNED_PHASE2_TRACKS: string[] = [];
