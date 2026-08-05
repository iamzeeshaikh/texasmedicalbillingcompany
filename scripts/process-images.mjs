/**
 * Source images → optimised WebP in src/assets/img/.
 *
 * The `Images/` folder holds 1080×1080 PNGs at ~1 MB each, named after the
 * human-readable service/specialty title. This script renames them to the
 * matching content slug, converts to WebP, and writes them where Astro's
 * asset pipeline can pick them up (`astro:assets` then derives the responsive
 * renditions and content hashes at build time).
 *
 * `Images/` itself is NOT shipped — it stays out of the build and out of git.
 *
 * Run: npm run images
 */
import { readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, basename, extname } from 'node:path';
import sharp from 'sharp';

const SRC = 'Images';
const OUT = 'src/assets/img';

/** Square source, displayed cropped — 1080 covers every rendition we ask for. */
const MAX = 1080;
const QUALITY = 76;

/**
 * Files carrying a tiled "Magnific" AI-upscaler watermark. It is faint but
 * visible across flat areas and cannot be cropped out, so these are excluded
 * rather than published. Replace the source files and delete the entry here.
 */
const WATERMARKED = new Set([
  'Specialties/High Volume/Cardiology-1.png',
  'Specialties/High Volume/Cardiology-2.png',
  'Specialties/High Volume/Family Medicine-1.png',
  'Specialties/High Volume/Internal Medicine-1.png',
]);

/** Byte-identical re-uploads of the sibling "-1"/"-2" file. */
const DUPLICATES = new Set([
  'Services/Front-End & Support/Prior Authorization Support.png',
  'Services/Front-End & Support/Small Practice Medical Billing.png',
]);

/** Source title → content slug. A title with no slug here fails the run. */
const SLUGS = {
  services: {
    'Medical Billing Services': 'medical-billing',
    'Revenue Cycle Management': 'revenue-cycle-management',
    'Medical Coding Support': 'medical-coding',
    'Provider Credentialing': 'credentialing',
    'Insurance Eligibility Verification': 'insurance-eligibility-verification',
    'Claims Submission': 'claims-submission',
    'Payment Posting': 'payment-posting',
    'Denial Management': 'denial-management',
    'Accounts Receivable Follow-Up': 'accounts-receivable-follow-up',
    'Prior Authorization Support': 'prior-authorization-support',
    'Claims Appeals': 'claims-appeals',
    'Underpayment Identification': 'underpayment-identification',
    'Billing Audit': 'billing-audit',
    'Old AR Recovery': 'old-ar-recovery',
    'Small Practice Medical Billing': 'small-practice-medical-billing',
  },
  specialties: {
    'Behavioral Health': 'behavioral-health-billing',
    Chiropractic: 'chiropractic-billing',
    'Mental Health': 'mental-health-billing',
    'Physical Therapy': 'physical-therapy-billing',
    Psychiatry: 'psychiatry-medical-billing',
    Cardiology: 'cardiology-medical-billing',
    'Family Medicine': 'family-medicine-medical-billing',
    'Internal Medicine': 'internal-medicine-medical-billing',
    Orthopedics: 'orthopedic-medical-billing',
    Pediatrics: 'pediatric-medical-billing',
    'Ambulatory Surgery Centers': 'ambulatory-surgery-center-billing',
    'General Surgery': 'general-surgery-medical-billing',
    'Pain Management': 'pain-management-billing',
    Telemedicine: 'telemedicine-billing',
    'Urgent Care': 'urgent-care-billing',
  },
};

/** Top-level source folder → output group. */
const GROUPS = { Services: 'services', Specialties: 'specialties' };

/** macOS writes `._name` AppleDouble sidecars on the exFAT drive. */
const isJunk = (name) => name.startsWith('._') || name === '.DS_Store';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (isJunk(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (extname(entry.name).toLowerCase() === '.png') out.push(full);
  }
  return out;
}

/** "Claims Submission-2.png" → { title: 'Claims Submission', variant: 2 } */
function parseName(file) {
  const stem = basename(file, extname(file));
  const match = stem.match(/^(.*)-(\d+)$/);
  return match
    ? { title: match[1], variant: Number(match[2]) }
    : { title: stem, variant: 1 };
}

const files = (await walk(SRC)).sort();
const skipped = { watermarked: [], duplicate: [] };
const manifest = { services: {}, specialties: {} };

for (const group of Object.values(GROUPS)) {
  await rm(join(OUT, group), { recursive: true, force: true });
  await mkdir(join(OUT, group), { recursive: true });
}

for (const file of files) {
  const rel = file.slice(SRC.length + 1);
  if (WATERMARKED.has(rel)) {
    skipped.watermarked.push(rel);
    continue;
  }
  if (DUPLICATES.has(rel)) {
    skipped.duplicate.push(rel);
    continue;
  }

  const group = GROUPS[rel.split('/')[0]];
  if (!group) throw new Error(`Unknown top-level folder for "${rel}"`);

  const { title, variant } = parseName(file);
  const slug = SLUGS[group][title];
  if (!slug) {
    throw new Error(
      `No slug mapped for ${group} image "${title}" (${rel}).\n` +
        `Add it to SLUGS.${group} in scripts/process-images.mjs.`,
    );
  }

  const name = `${slug}-${variant}.webp`;
  const dest = join(OUT, group, name);
  const info = await sharp(file)
    .resize(MAX, MAX, { fit: 'cover', withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(dest);

  (manifest[group][slug] ??= []).push(name);
  const kb = (info.size / 1024).toFixed(0);
  console.log(`  ${rel}  →  ${group}/${name}  (${kb} KB)`);
}

for (const group of Object.keys(manifest)) {
  for (const list of Object.values(manifest[group])) list.sort();
}

await writeFile(
  join(OUT, 'manifest.json'),
  JSON.stringify({ generated: new Date().toISOString(), ...manifest }, null, 2) + '\n',
);

const total = Object.values(manifest).reduce(
  (n, g) => n + Object.values(g).reduce((m, l) => m + l.length, 0),
  0,
);
console.log(`\n${total} images written to ${OUT}/`);
if (skipped.watermarked.length) {
  console.log(`\nSkipped — Magnific watermark (needs clean replacements):`);
  for (const f of skipped.watermarked) console.log(`  ${f}`);
}
if (skipped.duplicate.length) {
  console.log(`\nSkipped — byte-identical duplicate:`);
  for (const f of skipped.duplicate) console.log(`  ${f}`);
}

const missing = [];
for (const [group, map] of Object.entries(SLUGS)) {
  for (const slug of Object.values(map)) {
    if (!manifest[group][slug]) missing.push(`${group}/${slug}`);
  }
}
if (missing.length) {
  console.log(`\nMapped but no usable image survived: ${missing.join(', ')}`);
}
if (!existsSync(join(OUT, 'manifest.json'))) process.exitCode = 1;
