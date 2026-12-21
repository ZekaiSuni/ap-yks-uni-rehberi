import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const appRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(appRoot, '..');
const kitDir = path.join(repoRoot, 'arastirma', 'dossier_kit');
const incomingDir = path.join(kitDir, 'gelen_json');
const progressPath = path.join(kitDir, 'ILERLEME_DURUMU.json');
const schemaPath = path.join(kitDir, 'dossier_schema.json');
const outputPath = path.join(appRoot, 'src', 'data', 'verifiedDossiers.generated.ts');

const communityPath = path.join(repoRoot, 'data', 'community_pathways.json');
const communityOutPath = path.join(appRoot, 'src', 'data', 'communityPathways.generated.ts');

const VALID_FIELD_CATEGORIES = new Set([
  'cs_software',
  'core_engineering',
  'design_3d_modeling',
  'biomedical_bioeng',
  'molecular_compbio',
  'medicine_health',
  'econ_business_finance',
  'law_ir_politics',
  'psychology_cogsci',
  'humanities_arts_media',
]);

const VALID_REGIONS = new Set(['EU', 'UK', 'US', 'TR']);

function assert(condition, message) {
  if (!condition) {
    throw new Error(`[sync-dossiers] Doğrulama hatası: ${message}`);
  }
}

function validateDossier(dossier, filename, requiredKeys) {
  assert(dossier && typeof dossier === 'object' && !Array.isArray(dossier), `${filename}: kök tek bir JSON objesi olmalıdır.`);
  for (const key of requiredKeys) {
    assert(key in dossier, `${filename}: zorunlu alan eksik -> "${key}"`);
  }
  assert(VALID_REGIONS.has(dossier.region), `${filename}: geçersiz region -> "${dossier.region}"`);
  assert(Array.isArray(dossier.programs) && dossier.programs.length > 0, `${filename}: programs dizisi boş olamaz.`);
  for (const [idx, prog] of dossier.programs.entries()) {
    assert(
      VALID_FIELD_CATEGORIES.has(prog.field_category),
      `${filename}: programs[${idx}] geçersiz field_category -> "${prog.field_category}"`
    );
    assert(typeof prog.name === 'string' && prog.name.length > 0, `${filename}: programs[${idx}].name eksik.`);
    assert(
      typeof prog.official_program_url === 'string' && prog.official_program_url.startsWith('http'),
      `${filename}: programs[${idx}].official_program_url geçerli bir URL olmalıdır.`
    );
  }
  const hasFitKey =
    dossier.fit_by_field &&
    typeof dossier.fit_by_field === 'object' &&
    Object.keys(dossier.fit_by_field).some((k) => VALID_FIELD_CATEGORIES.has(k));
  assert(hasFitKey, `${filename}: fit_by_field içinde en az bir geçerli alan anahtarı olmalıdır.`);
  assert(
    Array.isArray(dossier.source_urls) && dossier.source_urls.length > 0,
    `${filename}: en az 1 canlı resmi source_urls bağlantısı zorunludur.`
  );
  for (const u of dossier.source_urls) {
    assert(typeof u === 'string' && u.startsWith('http'), `${filename}: geçersiz source_urls girdisi -> "${u}"`);
  }
}

function syncCommunityPathways() {
  let entries = [];
  if (fs.existsSync(communityPath)) {
    const raw = fs.readFileSync(communityPath, 'utf-8');
    entries = JSON.parse(raw);
    assert(Array.isArray(entries), 'data/community_pathways.json bir dizi olmalıdır.');
    const seen = new Set();
    for (const [idx, item] of entries.entries()) {
      assert(typeof item.id === 'string' && item.id.length > 0, `community_pathways[${idx}].id eksik.`);
      assert(!seen.has(item.id), `community_pathways yinelenen id -> "${item.id}"`);
      seen.add(item.id);
      assert(VALID_REGIONS.has(item.region), `community_pathways[${idx}].region geçersiz -> "${item.region}"`);
      assert(typeof item.university === 'string' && item.university.length > 0, `community_pathways[${idx}].university eksik.`);
      assert(Array.isArray(item.relevantTrackIds) && item.relevantTrackIds.length > 0, `community_pathways[${idx}].relevantTrackIds boş olamaz.`);
    }
  }
  const generated = `/* eslint-disable */
// BU DOSYA scripts/sync-dossiers.mjs TARAFINDAN OTOMATİK ÜRETİLİR — ELLE DÜZENLEMEYİNİZ.
// Kaynak: data/community_pathways.json
import { DeclarativePathwayEntry, compileDeclarativePathway } from '../engine/genericRuleEvaluator';
import { PathwayDefinition } from '../types/domain';

export const COMMUNITY_PATHWAY_ENTRIES: DeclarativePathwayEntry[] = ${JSON.stringify(entries, null, 2)};

export const COMMUNITY_PATHWAYS: PathwayDefinition[] = COMMUNITY_PATHWAY_ENTRIES.map(compileDeclarativePathway);
`;
  fs.writeFileSync(communityOutPath, generated, 'utf-8');
  console.log(`[sync-dossiers] Topluluk kartları doğrulandı: ${entries.length} bildirimsel yol.`);
}

function main() {
  assert(fs.existsSync(schemaPath), `Şema dosyası bulunamadı: ${schemaPath}`);
  assert(fs.existsSync(progressPath), `İlerleme dosyası bulunamadı: ${progressPath}`);

  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  const progress = JSON.parse(fs.readFileSync(progressPath, 'utf-8'));
  const requiredKeys = Array.isArray(schema.required) ? schema.required : [];

  const queueOrder = new Map();
  const queueEntries = [];
  const byRegion = {
    EU: { total: 0, done: 0 },
    UK: { total: 0, done: 0 },
    US: { total: 0, done: 0 },
    TR: { total: 0, done: 0 },
  };

  for (const u of progress.universities || []) {
    queueOrder.set(u.id, u.order);
    if (byRegion[u.region]) byRegion[u.region].total += 1;
    queueEntries.push({
      order: u.order,
      id: u.id,
      name: u.name,
      country: u.country,
      region: u.region,
      official_domain: u.official_domain,
      status: u.status,
      verified_date: u.verified_date ?? null,
    });
  }

  const dossiers = [];
  const seenIds = new Set();

  if (fs.existsSync(incomingDir)) {
    const files = fs
      .readdirSync(incomingDir)
      .filter((f) => f.endsWith('.json'))
      .sort();

    for (const file of files) {
      const fullPath = path.join(incomingDir, file);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (err) {
        throw new Error(`[sync-dossiers] Geçersiz JSON (${file}): ${err.message}`);
      }
      validateDossier(parsed, file, requiredKeys);
      assert(!seenIds.has(parsed.id), `${file}: yinelenen üniversite ID -> "${parsed.id}"`);
      seenIds.add(parsed.id);
      dossiers.push(parsed);
    }
  }

  dossiers.sort((a, b) => (queueOrder.get(a.id) ?? 999) - (queueOrder.get(b.id) ?? 999));

  for (const d of dossiers) {
    if (byRegion[d.region]) byRegion[d.region].done += 1;
  }

  const summary = {
    totalPlanned: queueEntries.length,
    verifiedCount: dossiers.length,
    byRegion,
    queue: queueEntries,
    syncedAt: new Date().toISOString().slice(0, 10),
  };

  const generated = `/* eslint-disable */
// BU DOSYA scripts/sync-dossiers.mjs TARAFINDAN OTOMATİK ÜRETİLİR — ELLE DÜZENLEMEYİNİZ.
// Kaynak: arastirma/dossier_kit/gelen_json/*.json
import { DossierProgressSummary, UniversityDossier } from '../types/dossier';

export const VERIFIED_DOSSIERS: UniversityDossier[] = ${JSON.stringify(dossiers, null, 2)};

export const VERIFIED_DOSSIERS_BY_ID: Record<string, UniversityDossier> = Object.fromEntries(
  VERIFIED_DOSSIERS.map((d) => [d.id, d])
);

export const DOSSIER_PROGRESS: DossierProgressSummary = ${JSON.stringify(summary, null, 2)};
`;

  fs.writeFileSync(outputPath, generated, 'utf-8');
  console.log(
    `[sync-dossiers] Başarılı: ${dossiers.length}/${queueEntries.length} resmi üniversite dosyası doğrulandı ve ${path.relative(appRoot, outputPath)} içine yazıldı.`
  );
  syncCommunityPathways();
}

main();
