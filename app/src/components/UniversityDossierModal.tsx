import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe2,
  GraduationCap,
  ShieldAlert,
  TrendingUp,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import { DOSSIER_FIELD_META, DOSSIER_FIELD_ORDER, DossierFieldCategory, UniversityDossier } from '../types/dossier';
import { COMMUNITY_CONFIG } from '../config/community';

interface UniversityDossierModalProps {
  dossier: UniversityDossier;
  onClose: () => void;
}

function formatBoolOrStr(val: boolean | string | null | undefined): {
  text: string;
  tone: 'open' | 'cond' | 'elim' | 'muted';
} {
  if (val === true || val === 'true') return { text: 'Evet', tone: 'open' };
  if (val === false || val === 'false') return { text: 'Hayır', tone: 'elim' };
  if (val === null || val === undefined || val === '') return { text: 'Belirtilmedi', tone: 'muted' };
  const s = String(val);
  if (s.toUpperCase().includes('UNVERIFIED')) return { text: 'Doğrulanmadı (UNVERIFIED)', tone: 'cond' };
  return { text: s, tone: 'cond' };
}

export const UniversityDossierModal: React.FC<UniversityDossierModalProps> = ({
  dossier,
  onClose,
}) => {
  const [selectedField, setSelectedField] = useState<'ALL' | DossierFieldCategory>('ALL');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const filteredPrograms =
    selectedField === 'ALL'
      ? dossier.programs
      : dossier.programs.filter((p) => p.field_category === selectedField);

  const directEntry = formatBoolOrStr(dossier.turkish_diploma_policy.direct_entry_allowed);
  const yksReq = formatBoolOrStr(dossier.turkish_diploma_policy.requires_yks_placement);
  const semCounted = formatBoolOrStr(dossier.ap_requirements.ap_seminar_research_counted);
  const calcAb = formatBoolOrStr(dossier.ap_requirements.ap_calc_ab_accepted);
  const rcWaiver = formatBoolOrStr(dossier.language_requirements.rc_english_medium_waiver_accepted);
  const needBlind = formatBoolOrStr(dossier.costs_and_scholarships.need_blind_for_internationals);

  return (
    <div
      className="dossier-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`${dossier.university_name} Resmi Kayıt-Kabul Dosyası`}
      onClick={onClose}
    >
      <div className="dossier-modal" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Üst Başlık */}
        <div className="dossier-modal-header">
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 6 }}>
              <span className="badge badge-open">
                <CheckCircle2 size={11} /> Resmi Siteden Doğrulandı ({dossier.verified_date})
              </span>
              {dossier.qs_2026_overall && (
                <span className="badge badge-gold">{dossier.qs_2026_overall.split('(')[0].trim()}</span>
              )}
              <span className="badge badge-muted">
                {dossier.country} • {dossier.official_domain}
              </span>
            </div>
            <h2 style={{ margin: 0, color: '#ffffff', fontSize: 22, fontFamily: 'Newsreader, serif' }}>
              {dossier.university_name} — Resmi Kayıt-Kabul Dosyası
            </h2>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)', marginTop: 3 }}>
              İncelenen Döngü: {dossier.academic_year_checked}
            </div>
            <div style={{ fontSize: 11, color: '#f3d7b3', marginTop: 2 }}>
              Veriler 2027 giriş döngüsü resmi sayfalarına aittir ({dossier.verified_date}); 2029 başvurusu öncesinde harç, sınav ve kontenjanlar yeniden teyit edilmelidir.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <a
              className="btn btn-ghost-light btn-sm"
              href={COMMUNITY_CONFIG.buildIssueUrl(
                `Dosya güncelleme: ${dossier.university_name}`,
                `Üniversite: ${dossier.university_name} (${dossier.id})\nSon Doğrulama: ${dossier.verified_date}\n\nGüncellenmesi gereken bilgi:\n\nResmi kaynak bağlantısı:`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bu üniversite dosyasında hata veya güncelleme bildir"
            >
              <ExternalLink size={13} /> Güncelleme Bildir
            </a>
            <button className="btn btn-ghost-light btn-sm" onClick={onClose} aria-label="Dosyayı kapat">
              <X size={16} /> Kapat
            </button>
          </div>
        </div>

        {/* Kaydırılabilir İçerik Gövdesi */}
        <div className="dossier-modal-body">
          {/* 1. 5 Eşit Alan Kapsam Barı + Program Kartları */}
          <section className="dossier-section">
            <div className="dossier-section-title">
              <GraduationCap size={18} color="#b58d3d" />
              1. 5 Eşit Alanda Somut Lisans Bölümleri (
              {
                dossier.programs.filter(
                  (pr) =>
                    pr.degree_type !== null &&
                    !pr.name.toLowerCase().includes('lisans yok')
                ).length
              }{' '}
              Program)
            </div>
            <p style={{ fontSize: 12.5, color: '#556171', margin: '0 0 10px' }}>
              Her üniversite 5 hedef alana eşit mesafede taranmıştır. Alan kutularına tıklayarak bölümleri filtreleyebilirsiniz:
            </p>

            {/* 5 Alan Eşit Özet Kartları */}
            <div className="dossier-field-grid">
              {DOSSIER_FIELD_ORDER.filter((cat) => cat in dossier.fit_by_field).map((cat) => {
                const meta = DOSSIER_FIELD_META[cat];
                const progs = dossier.programs.filter((p) => p.field_category === cat);
                const realProgs = progs.filter(
                  (pr) =>
                    pr.degree_type !== null &&
                    !pr.name.toLowerCase().includes('lisans yok')
                );
                const fitText = dossier.fit_by_field[cat];
                const isFallbackOnly =
                  realProgs.length > 0 &&
                  realProgs.every((pr) => pr.name.toUpperCase().includes('DEĞİL'));
                const hasProgram = realProgs.length > 0 && fitText !== null && !isFallbackOnly;
                const active = selectedField === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`dossier-field-chip ${active ? 'active' : ''} ${hasProgram ? 'has-prog' : 'no-prog'}`}
                    onClick={() => setSelectedField(active ? 'ALL' : cat)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                      <strong style={{ fontSize: 12.5, color: '#0e2240' }}>{meta.shortLabel}</strong>
                      <span
                        className={`badge ${
                          hasProgram ? 'badge-open' : isFallbackOnly ? 'badge-cond' : 'badge-muted'
                        }`}
                      >
                        {hasProgram
                          ? `${realProgs.length} Prog.`
                          : isFallbackOnly
                          ? 'Yakın Alt.'
                          : 'Lisans Yok'}
                      </span>
                    </div>
                    <div style={{ fontSize: 11.5, color: '#556171', textAlign: 'left', marginTop: 4 }}>
                      {fitText
                        ? fitText.length > 105
                          ? `${fitText.slice(0, 105)}…`
                          : fitText
                        : 'Bu üniversitede bu alanda ayrı lisans programı bulunmuyor.'}
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedField !== 'ALL' && (
              <div style={{ marginBottom: 10 }}>
                <button className="btn btn-sm" onClick={() => setSelectedField('ALL')}>
                  Tüm 5 Alanı Göster ({dossier.programs.length} Program)
                </button>
              </div>
            )}

            {/* Program Detay Kartları */}
            {filteredPrograms.length === 0 ? (
              <div className="issue-box issue-warning">
                Bu üniversitede <strong>{DOSSIER_FIELD_META[selectedField as DossierFieldCategory]?.label}</strong> alanında ayrı lisans programı bulunmamaktadır.
              </div>
            ) : (
              <div className="dossier-prog-grid">
                {filteredPrograms.map((prog, idx) => {
                  const meta = DOSSIER_FIELD_META[prog.field_category];
                  return (
                    <div key={`${prog.name}-${idx}`} className="dossier-prog-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 4 }}>
                            <span
                              className="badge"
                              style={{ background: '#f0f4fa', color: meta.color, border: `1px solid ${meta.color}33` }}
                            >
                              {meta.shortLabel}
                            </span>
                            {prog.ucas_or_program_code && (
                              <span className="badge badge-gold">Kod: {prog.ucas_or_program_code}</span>
                            )}
                            {prog.degree_type && (
                              <span className="badge badge-muted">
                                {prog.degree_type}
                                {prog.duration_years ? ` • ${prog.duration_years} yıl` : ''}
                                {prog.language ? ` • ${prog.language}` : ''}
                              </span>
                            )}
                          </div>
                          <strong style={{ fontSize: 14.5, color: '#0e2240' }}>{prog.name}</strong>
                        </div>
                        <a
                          href={prog.official_program_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm"
                          style={{ textDecoration: 'none', flexShrink: 0 }}
                        >
                          Resmi Sayfa <ExternalLink size={12} />
                        </a>
                      </div>

                      <ul style={{ margin: '8px 0 0 18px', padding: 0, fontSize: 12.5, color: '#334155' }}>
                        {prog.subject_specific_prereqs.map((req, rIdx) => (
                          <li key={rIdx} style={{ marginBottom: 3 }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 2. Türk Lise Diploması (RK) & AP Politikası */}
          <section className="dossier-section">
            <div className="dossier-section-title">
              <BookOpen size={18} color="#b58d3d" />
              2. Türk Lise Diploması (Robert Kolej) &amp; AP Politikası
            </div>

            <div className="dossier-kv-grid">
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">Türk Diploması Doğrudan Kabul</div>
                <span className={`badge badge-${directEntry.tone}`}>{directEntry.text}</span>
              </div>
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">YKS Yerleşme Belgesi Şartı</div>
                <span className={`badge badge-${yksReq.tone === 'open' ? 'cond' : 'open'}`}>
                  {yksReq.text === 'Hayır' ? 'Gerekmiyor ✓' : yksReq.text}
                </span>
              </div>
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">Minimum AP Sayısı &amp; Puanı</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0e2240' }}>
                  {dossier.ap_requirements.min_ap_count}
                </div>
                <div style={{ fontSize: 11.5, color: '#556171' }}>{dossier.ap_requirements.min_ap_scores}</div>
              </div>
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">AP Seminar / Research Sayımı</div>
                <span className={`badge badge-${semCounted.tone === 'open' ? 'open' : semCounted.tone === 'elim' ? 'elim' : 'cond'}`}>
                  {semCounted.text === 'Hayır' ? 'Kotaya Sayılmaz ✗' : semCounted.text}
                </span>
              </div>
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">AP Calculus AB Kabul Durumu</div>
                <span className={`badge badge-${calcAb.tone}`}>{calcAb.text}</span>
              </div>
              <div className="dossier-kv-box">
                <div className="dossier-kv-label">Minimum Diploma Ortalaması</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0e2240' }}>
                  {dossier.turkish_diploma_policy.minimum_gpa_percent || 'Sayısal alt sınır yayımlanmamış'}
                </div>
              </div>
            </div>

            <div className="issue-box issue-info" style={{ marginTop: 10 }}>
              <strong>Türk Diploması Değerlendirme Kuralı:</strong> {dossier.turkish_diploma_policy.details}
            </div>

            {/* Alana Göre AP Eşlemeleri */}
            <div style={{ overflowX: 'auto', marginTop: 10 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 210 }}>Hedef Alan</th>
                    <th>Zorunlu / Önerilen AP Ders Eşlemesi</th>
                  </tr>
                </thead>
                <tbody>
                  {DOSSIER_FIELD_ORDER.filter((cat) => cat in dossier.ap_requirements.mandatory_ap_subjects_by_field).map((cat) => (
                    <tr key={cat}>
                      <td><strong>{DOSSIER_FIELD_META[cat].shortLabel}</strong></td>
                      <td style={{ fontSize: 12.5 }}>
                        {(dossier.ap_requirements.mandatory_ap_subjects_by_field?.[cat] || []).join(' • ') || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {dossier.ap_requirements.excluded_ap_subjects.length > 0 && (
              <div className="issue-box issue-warning" style={{ marginTop: 10 }}>
                <strong>Hariç Tutulan / Sayılmayan AP’ler:</strong>{' '}
                {dossier.ap_requirements.excluded_ap_subjects.join(' | ')}
              </div>
            )}
          </section>

          {/* 3. Giriş Sınavları, Mülakat & Dil Yeterliliği */}
          <section className="dossier-section">
            <div className="dossier-section-title">
              <FileCheck2 size={18} color="#b58d3d" />
              3. Giriş Sınavları, Mülakat &amp; Dil Yeterliliği
            </div>

            {dossier.standardized_and_entrance_tests.subject_entrance_tests.length > 0 ? (
              <div style={{ overflowX: 'auto', marginBottom: 12 }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Giriş Sınavı</th>
                      <th>Modüller / Kapsam</th>
                      <th>Sınav &amp; Kayıt Tarihleri</th>
                      <th>Geçerli Olduğu Bölümler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dossier.standardized_and_entrance_tests.subject_entrance_tests.map((t, i) => (
                      <tr key={i}>
                        <td><strong>{t.exam_name}</strong></td>
                        <td style={{ fontSize: 12.5 }}>{t.modules_or_topics}</td>
                        <td style={{ fontSize: 12.5 }}>{t.test_dates}</td>
                        <td style={{ fontSize: 12.5 }}>{t.applies_to_programs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="issue-box issue-info">Özel alan giriş sınavı listelenmemiştir.</div>
            )}

            <div className="form-grid">
              <div className="dossier-subcard">
                <strong style={{ color: '#0e2240', fontSize: 13 }}>SAT / ACT Politikası</strong>
                <p style={{ margin: '5px 0 0', fontSize: 12.5, color: '#334155' }}>
                  {dossier.standardized_and_entrance_tests.sat_act_policy}
                </p>
              </div>
              <div className="dossier-subcard">
                <strong style={{ color: '#0e2240', fontSize: 13 }}>Mülakat Politikası</strong>
                <p style={{ margin: '5px 0 0', fontSize: 12.5, color: '#334155' }}>
                  {dossier.standardized_and_entrance_tests.interview_required}
                </p>
              </div>
            </div>

            <div
              className={`issue-box ${
                dossier.language_requirements.english_tests_and_min_scores.toLowerCase().includes('kabul edilmiyor')
                  ? 'issue-error'
                  : 'issue-warning'
              }`}
              style={{ marginTop: 10 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                <strong>İngilizce Yeterlilik (IELTS / TOEFL):</strong>
                <span className={`badge badge-${rcWaiver.tone === 'open' ? 'open' : 'elim'}`}>
                  RK İngilizce Muafiyeti: {rcWaiver.text}
                </span>
              </div>
              <div>{dossier.language_requirements.english_tests_and_min_scores}</div>
              {dossier.language_requirements.local_language_requirement && (
                <div style={{ marginTop: 6 }}>
                  <strong>Yerel Dil Şartı:</strong> {dossier.language_requirements.local_language_requirement}
                </div>
              )}
              {dossier.masters_bridge_note && (
                <div style={{ marginTop: 6 }}>
                  <strong>Yüksek Lisans (M.Sc. İngilizce) Köprüsü:</strong> {dossier.masters_bridge_note}
                </div>
              )}
            </div>
          </section>

          {/* 4. Başvuru Portalı, Takvim, Portfolyo & Belgeler */}
          <section className="dossier-section">
            <div className="dossier-section-title">
              <CalendarDays size={18} color="#b58d3d" />
              4. Başvuru Portalı, Son Tarihler, Portfolyo &amp; Belge Listesi
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="badge badge-info">Portal: {dossier.application_process.portal}</span>
              <span className="badge badge-muted">Referans: {dossier.application_process.reference_letters_count}</span>
            </div>

            <div style={{ overflowX: 'auto', marginBottom: 10 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tur / Aşama</th>
                    <th>Kesin Tarih</th>
                    <th>Önemli Not</th>
                  </tr>
                </thead>
                <tbody>
                  {dossier.application_process.deadlines.map((dl, idx) => (
                    <tr key={idx}>
                      <td><strong>{dl.round}</strong></td>
                      <td><span className="badge badge-gold">{dl.date}</span></td>
                      <td style={{ fontSize: 12.5 }}>{dl.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="form-grid">
              <div className="dossier-subcard">
                <strong style={{ color: '#0e2240', fontSize: 13 }}>Niyet Mektubu / Essay</strong>
                <p style={{ margin: '5px 0 0', fontSize: 12.5, color: '#334155' }}>
                  {dossier.application_process.essays_or_personal_statement}
                </p>
              </div>
              <div className="dossier-subcard">
                <strong style={{ color: '#0e2240', fontSize: 13 }}>Portfolyo / Maker / 3B Çalışma</strong>
                <p style={{ margin: '5px 0 0', fontSize: 12.5, color: '#334155' }}>
                  {dossier.application_process.portfolio_or_maker_supplement}
                </p>
              </div>
              <div className="dossier-subcard">
                <strong style={{ color: '#0e2240', fontSize: 13 }}>Zorunlu Belge Kontrol Listesi</strong>
                <ul style={{ margin: '5px 0 0 18px', padding: 0, fontSize: 12, color: '#334155' }}>
                  {dossier.application_process.required_documents_checklist.map((doc, i) => (
                    <li key={i} style={{ marginBottom: 2 }}>{doc}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Maliyet (TCO) & T.C. Vatandaşına Burslar */}
          <section className="dossier-section">
            <div className="dossier-section-title">
              <Wallet size={18} color="#b58d3d" />
              5. Gerçek Maliyet (Non-EU TCO) &amp; T.C. Vatandaşına Açık Burslar
            </div>

            <div className="form-grid" style={{ marginBottom: 10 }}>
              <div className="dossier-subcard">
                <div className="dossier-kv-label">Yıllık Harç (T.C. / Non-EU)</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0e2240', marginTop: 3 }}>
                  {dossier.costs_and_scholarships.annual_tuition_non_eu}
                </div>
                {dossier.costs_and_scholarships.annual_tuition_eu && (
                  <div style={{ fontSize: 11.5, color: '#556171', marginTop: 4 }}>
                    AB Kıyas: {dossier.costs_and_scholarships.annual_tuition_eu}
                  </div>
                )}
              </div>
              <div className="dossier-subcard">
                <div className="dossier-kv-label">Resmi Yıllık Yaşam Gideri</div>
                <div style={{ fontSize: 12.5, color: '#334155', marginTop: 3 }}>
                  {dossier.costs_and_scholarships.estimated_annual_living_cost}
                </div>
              </div>
              <div className="dossier-subcard">
                <div className="dossier-kv-label">Vize Mali Kanıt / Need-Blind</div>
                <div style={{ marginTop: 3, marginBottom: 4 }}>
                  <span className={`badge badge-${needBlind.tone === 'open' ? 'open' : 'muted'}`}>
                    Uluslararası Need-Blind: {needBlind.text}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#334155' }}>
                  {dossier.costs_and_scholarships.visa_blocked_account_or_proof}
                </div>
              </div>
            </div>

            {dossier.costs_and_scholarships.scholarships_for_tr_citizens.length > 0 && (
              <div style={{ display: 'grid', gap: 8 }}>
                {dossier.costs_and_scholarships.scholarships_for_tr_citizens.map((sc, i) => (
                  <div
                    key={i}
                    style={{
                      padding: 12,
                      borderRadius: 8,
                      background: '#f6efe0',
                      border: '1px solid #e3cf9e',
                      fontSize: 12.5,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                      <strong style={{ color: '#0e2240' }}>
                        <Award size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        {sc.name}
                      </strong>
                      <span className="badge badge-gold">Son Tarih: {sc.deadline}</span>
                    </div>
                    <div style={{ marginTop: 4 }}><strong>Kapsam:</strong> {sc.coverage}</div>
                    <div style={{ marginTop: 2, color: '#475569' }}><strong>Koşullar:</strong> {sc.criteria}</div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 6. RK L11-L12 Ders Stratejisi, Avantajlar/Riskler, Verification Gaps & Canlı Kaynaklar */}
          <section className="dossier-section" style={{ marginBottom: 0 }}>
            <div className="dossier-section-title">
              <Globe2 size={18} color="#b58d3d" />
              6. Robert Kolej L11–L12 Ders Stratejisi, Riskler &amp; Doğrulama Şeffaflığı
            </div>

            <div
              style={{
                padding: 13,
                borderRadius: 9,
                background: '#f5f8fc',
                border: '1px solid #bcd0ea',
                fontSize: 13,
                marginBottom: 12,
              }}
            >
              <strong style={{ color: '#0e2240' }}>Robert Kolej L11–L12 Ders Seçim Dengesi (5 Alana Eşit):</strong>
              <div style={{ marginTop: 4, color: '#1e293b' }}>{dossier.general_notes.rk_l11_l12_course_advice}</div>
            </div>

            <div className="form-grid" style={{ marginBottom: 12 }}>
              <div style={{ border: '1px solid var(--open-border)', background: 'var(--open-bg)', borderRadius: 10, padding: 13 }}>
                <div style={{ fontWeight: 700, color: 'var(--open-fg)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                  <TrendingUp size={15} /> Öne Çıkan Avantajlar
                </div>
                <ul style={{ margin: '0 0 0 18px', padding: 0, fontSize: 12.5 }}>
                  {dossier.general_notes.advantages.map((a, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{a}</li>
                  ))}
                </ul>
              </div>

              <div style={{ border: '1px solid var(--elim-border)', background: 'var(--elim-bg)', borderRadius: 10, padding: 13 }}>
                <div style={{ fontWeight: 700, color: 'var(--elim-fg)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                  <ShieldAlert size={15} /> Riskler ve Başvuru Tuzakları
                </div>
                <ul style={{ margin: '0 0 0 18px', padding: 0, fontSize: 12.5 }}>
                  {dossier.general_notes.risks_and_traps.map((r, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Doğrulanamayan / Eksik Kalan Noktalar (Sıfır Halüsinasyon Şeffaflığı) */}
            {dossier.verification_gaps.length > 0 && (
              <div className="issue-box issue-warning" style={{ marginBottom: 12 }}>
                <div className="issue-title">
                  <AlertTriangle size={15} /> Şeffaflık Notu — Resmi Sitede Teyit Edilemeyen / Yazılı Sorulması Gereken Noktalar ({dossier.verification_gaps.length})
                </div>
                <ul style={{ margin: '4px 0 0 18px', padding: 0, fontSize: 12 }}>
                  {dossier.verification_gaps.map((g, i) => (
                    <li key={i} style={{ marginBottom: 3 }}>{g}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Canlı Resmi Kaynak URL'leri */}
            <div className="dossier-subcard">
              <strong style={{ fontSize: 12.5, color: '#0e2240' }}>
                Doğrulanan Resmi Kaynak Bağlantıları ({dossier.source_urls.length} Canlı Sayfa)
              </strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                {dossier.source_urls.map((u, idx) => {
                  const cleanLabel = u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 62);
                  return (
                    <a
                      key={idx}
                      href={u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="badge badge-info"
                      style={{ textDecoration: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}
                      title={u}
                    >
                      {cleanLabel}{u.replace(/^https?:\/\/(www\.)?/, '').length > 62 ? '…' : ''} <ExternalLink size={10} />
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Alt Kapatma Şeridi */}
        <div className="dossier-modal-footer">
          <span style={{ fontSize: 12, color: '#556171' }}>
            <XCircle size={12} style={{ verticalAlign: 'middle', marginRight: 4, display: 'none' }} />
            Karar destek verisidir; başvuru yılınızda (L12) resmi üniversite sayfalarından son teyit yapılmalıdır.
          </span>
          <button className="btn btn-primary btn-sm" onClick={onClose}>
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
