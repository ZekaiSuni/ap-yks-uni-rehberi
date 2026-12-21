import React, { useRef } from 'react';
import { Download, ExternalLink, Printer, ShieldAlert, Upload } from 'lucide-react';
import type { UiTheme } from '../App';
import { COMMUNITY_CONFIG } from '../config/community';

interface HeaderBarProps {
  uiTheme: UiTheme;
  onChangeTheme: (theme: UiTheme) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onPrint: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  uiTheme,
  onChangeTheme,
  onExportJson,
  onImportJson,
  onPrint,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <header className="rc-header">
      <div className="rc-header-inner">
        <div className="rc-brand">
          <div className="rc-crest">AP</div>
          <div>
            <div className="rc-kicker">AP–YKS REHBERİ // AÇIK KAYNAK • {COMMUNITY_CONFIG.catalogAcademicYear}</div>
            <h1 className="rc-title">AP–YKS Üniversite Rehberi</h1>
            <p className="rc-subtitle">
              Gönüllü veli ve açık kaynak çalışması • Hazırlık–L12 • SAY / EA / SÖZ / Tıp / Sanat • %100 tarayıcı içi (KVKK sıfır veri)
            </p>
          </div>
        </div>

        <div className="rc-header-actions no-print">
          <span
            className="rc-disclaimer-pill"
            title="Bu uygulama resmî bir okul uygulaması değildir ve karar verici değildir."
          >
            <ShieldAlert size={14} />
            Bağımsız açık kaynak araçtır — Resmî okul uygulaması değildir; karar aile &amp; danışmanlığa aittir
          </span>

          <a
            href={COMMUNITY_CONFIG.getContributingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light btn-sm"
            aria-label="Katkı rehberini yeni sekmede aç"
          >
            <ExternalLink size={13} /> Katkı Yap
          </a>

          <div className="theme-toggle" role="group" aria-label="Arayüz Teması">
            <button
              type="button"
              className={`theme-toggle-btn ${uiTheme === 'swiss' ? 'active' : ''}`}
              onClick={() => onChangeTheme('swiss')}
              title="Keskin Swiss Spec görünümü"
            >
              SWISS SPEC
            </button>
            <button
              type="button"
              className={`theme-toggle-btn ${uiTheme === 'classic' ? 'active' : ''}`}
              onClick={() => onChangeTheme('classic')}
              title="Klasik görünüm"
            >
              KLASİK
            </button>
          </div>

          <button className="btn btn-ghost-light btn-sm" onClick={onExportJson}>
            <Download size={14} /> JSON Kaydet
          </button>

          <button
            className="btn btn-ghost-light btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} /> JSON Yükle
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportJson(f);
              e.target.value = '';
            }}
          />

          <button className="btn btn-gold btn-sm" onClick={onPrint}>
            <Printer size={14} /> PDF / Yazdır
          </button>
        </div>
      </div>
    </header>
  );
};
