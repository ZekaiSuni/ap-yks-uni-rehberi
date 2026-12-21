/**
 * Merkezi topluluk ve açık kaynak yapılandırması.
 * Projeyi fork eden herkes yalnızca bu dosyadaki repoUrl alanını güncelleyerek
 * "Veri Güncelle / Hata Bildir" bağlantılarını kendi deposuna yönlendirebilir.
 */
export const COMMUNITY_CONFIG = {
  repoUrl: 'https://github.com/ZekaiSuni/ap-yks-uni-rehberi',
  catalogAcademicYear: '2027–2028',
  issueTemplate: 'veri-guncelleme.md',
  buildIssueUrl(title: string, body: string): string {
    const params = new URLSearchParams({
      template: this.issueTemplate,
      title,
      body,
    });
    return `${this.repoUrl}/issues/new?${params.toString()}`;
  },
  getContributingUrl(): string {
    return `${this.repoUrl}/blob/main/KATKI_REHBERI.md`;
  },
};
