/**
 * Photo registry for service and specialty imagery.
 *
 * Files come from `Images/` via `npm run images`, which renames them to the
 * matching content slug and writes WebP into `src/assets/img/`. Astro's asset
 * pipeline turns those into hashed, responsive renditions at build time.
 *
 * Alt text describes what is actually in the photograph — not the page it sits
 * on. That is the accessible and correct-for-SEO behaviour: a screen reader
 * user gets the image, and the surrounding heading already carries the topic.
 * Never keyword-stuff these strings.
 */
import type { ImageMetadata } from 'astro';

export interface PageImage {
  src: ImageMetadata;
  alt: string;
}

export type ImageGroup = 'services' | 'specialties';

const serviceModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/img/services/*.webp',
  { eager: true },
);
const specialtyModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/img/specialties/*.webp',
  { eager: true },
);

/**
 * Alt text keyed by generated filename. Every file in src/assets/img must have
 * an entry — `assertAltCoverage()` below fails the build if one is missing, so
 * a new image can never ship with empty or auto-generated alt text.
 */
const ALT: Record<string, string> = {
  // ---- Services ----
  'accounts-receivable-follow-up-1':
    'Billing staff member on the phone with a payer, following up on an unpaid claim',
  'accounts-receivable-follow-up-2':
    'Two colleagues reviewing an aged accounts receivable report on a tablet',
  'billing-audit-1':
    'Auditor in scrubs checking billing figures on a calculator while making notes',
  'billing-audit-2':
    'Printed billing charts, a calculator and a stethoscope laid out for a billing audit',
  'claims-appeals-1':
    'Appeals specialist on the phone with a payer while writing notes on a claim',
  'claims-appeals-2':
    'Clinician assembling clinical documentation for a claim appeal at a laptop',
  'claims-submission-1':
    'Printed insurance claim form on a clipboard beside a stethoscope and pen',
  'claims-submission-2': 'Biller typing a medical insurance claim form on a laptop',
  'credentialing-1':
    'Provider completing credentialing paperwork on a clipboard at a desk',
  'credentialing-2':
    'Physician and administrator reviewing credentialing applications together',
  'denial-management-1':
    'Practice team reviewing denied claims together around a meeting table',
  'denial-management-2':
    'Denial analyst working through a claim correction queue on a desktop screen',
  'insurance-eligibility-verification-1':
    'Coverage and benefits data displayed over a clinic workstation',
  'insurance-eligibility-verification-2':
    'Clinician checking a patient’s insurance coverage on a tablet',
  'medical-billing-1':
    'Itemised medical billing statement listing procedure codes and amounts beside a calculator',
  'medical-billing-2':
    'Medical biller comparing a printed report against claim data on dual monitors',
  'medical-coding-1':
    'Medical coder in a white coat working across two monitors of coded claim lines',
  'medical-coding-2':
    'Coding specialist with a stethoscope reviewing claim data at a clinic workstation',
  'old-ar-recovery-1':
    'Physician reviewing an aged accounts receivable summary on a clipboard',
  'old-ar-recovery-2':
    'Practice owner holding a long unpaid claim printout while working at a laptop',
  'payment-posting-1':
    'Clinician in scrubs holding a tablet while totalling payments on a calculator',
  'payment-posting-2':
    'Front-desk staff member posting insurance payments in practice management software',
  'prior-authorization-support-1':
    'Authorization support team working payer queues on headsets',
  'prior-authorization-support-2':
    'Prior authorization specialist tracking pending requests on screen',
  'revenue-cycle-management-1':
    'Practice team reviewing revenue cycle charts and a laptop across a desk',
  'revenue-cycle-management-2':
    'Revenue cycle team monitoring billing performance dashboards on a wall of screens',
  'small-practice-medical-billing-1':
    'Clinician entering charges into practice management software on a laptop',
  'small-practice-medical-billing-2':
    'Physician in a small practice reviewing billing paperwork beside a laptop',
  'underpayment-identification-1':
    'Analyst comparing contracted rates against posted payments on dual screens',
  'underpayment-identification-2':
    'Two analysts reviewing payer contract variance data on a laptop',

  // ---- Specialties ----
  'ambulatory-surgery-center-billing-1':
    'Operating room in an ambulatory surgery center prepared for the next case',
  'ambulatory-surgery-center-billing-2':
    'Surgical team counting instruments before a procedure at a surgery center',
  'behavioral-health-billing-1':
    'Behavioral health clinician taking notes during a counselling session',
  'behavioral-health-billing-2':
    'Counsellor talking with a patient during a behavioral health appointment',
  'chiropractic-billing-1':
    'Chiropractor examining a patient’s spine during a clinic visit',
  'chiropractic-billing-2':
    'Chiropractor performing a spinal adjustment on a treatment table',
  'family-medicine-medical-billing-2':
    'Family physician examining a child with a stethoscope while a parent looks on',
  'general-surgery-medical-billing-1':
    'Surgical team working under operating lights during a procedure',
  'general-surgery-medical-billing-2': 'Two surgeons operating together in a hospital theatre',
  'internal-medicine-medical-billing-2':
    'Internal medicine physician listening to an older patient’s chest with a stethoscope',
  'mental-health-billing-1':
    'Therapist taking notes while a patient talks during a mental health session',
  'mental-health-billing-2':
    'Patient sitting with their head in their hands during a mental health visit',
  'orthopedic-medical-billing-1':
    'Clinician fitting a supportive boot to a patient’s ankle in an orthopedic clinic',
  'orthopedic-medical-billing-2':
    'Orthopedic surgeon explaining a knee joint model to a patient',
  'pain-management-billing-1':
    'Pain management clinician assessing a patient’s lower back',
  'pain-management-billing-2':
    'Therapist guiding a patient through a leg stretch during pain treatment',
  'pediatric-medical-billing-1': 'Pediatrician examining an infant with a stethoscope',
  'pediatric-medical-billing-2':
    'Pediatrician checking a baby’s heartbeat during a well-child visit',
  'physical-therapy-billing-1':
    'Physical therapist guiding a patient through a dumbbell exercise',
  'physical-therapy-billing-2':
    'Physical therapist assisting a patient with a shoulder mobility stretch',
  'psychiatry-medical-billing-1': 'Psychiatrist taking notes during a patient consultation',
  'psychiatry-medical-billing-2':
    'Psychiatrist meeting with a patient during a therapy appointment',
  'telemedicine-billing-1':
    'Stethoscope reaching out of a tablet screen, representing a virtual visit',
  'telemedicine-billing-2': 'Patient consulting a physician over a video call on a laptop',
  'urgent-care-billing-1': 'Urgent care nurse taking a patient’s blood pressure',
  'urgent-care-billing-2': 'Urgent care physician greeting a patient with a handshake',
};

/** "…/claims-submission-2.webp" → "claims-submission-2" */
const keyOf = (path: string) => path.split('/').pop()!.replace(/\.webp$/, '');

/** "claims-submission-2" → "claims-submission" */
const slugOf = (key: string) => key.replace(/-\d+$/, '');

/** Every image, keyed by its source stem (e.g. "claims-submission-2"). */
const BY_KEY = new Map<string, PageImage>();

function build(modules: Record<string, { default: ImageMetadata }>) {
  const bySlug = new Map<string, PageImage[]>();
  for (const path of Object.keys(modules).sort()) {
    const key = keyOf(path);
    const alt = ALT[key];
    if (!alt) {
      throw new Error(
        `[images] No alt text for "${key}". Add an entry to ALT in src/lib/images.ts — ` +
          `images must never ship without a description.`,
      );
    }
    const image: PageImage = { src: modules[path].default, alt };
    BY_KEY.set(key, image);
    const slug = slugOf(key);
    const list = bySlug.get(slug) ?? [];
    list.push(image);
    bySlug.set(slug, list);
  }
  return bySlug;
}

const REGISTRY: Record<ImageGroup, Map<string, PageImage[]>> = {
  services: build(serviceModules),
  specialties: build(specialtyModules),
};

/**
 * Photos unsuitable as generic filler, even though they are fine on their own
 * page where the surrounding copy frames them:
 *  - the two with visibly garbled AI-generated text baked into the screens
 *  - the visibly distressed subject, which reads badly under neutral headings
 */
const NOT_GENERIC = new Set([
  'revenue-cycle-management-2', // screen text reads "ACCOUTNUMTS"
  'prior-authorization-support-2', // screen text reads "Prior Authroization Specialist"
  'old-ar-recovery-2', // subject with head in hands
  'medical-billing-2', // reserved for the home page hero
]);

/**
 * Pool for pages with no dedicated image. Every *service* photo qualifies —
 * they are all billing-desk and back-office scenes with no specialty cue — so
 * the pool is derived rather than hand-listed, and stays wide enough that a
 * long page does not show the same photo three times. Specialty photos are
 * deliberately excluded: a chiropractor's hands under "Contact Us" reads wrong.
 */
const FALLBACKS: PageImage[] = [...BY_KEY.entries()]
  .filter(([key]) => REGISTRY.services.has(slugOf(key)) && !NOT_GENERIC.has(key))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image]) => image);

if (FALLBACKS.length === 0) {
  throw new Error('[images] No fallback images available — run `npm run images`.');
}

/** Stable, well-spread index from a page key so a page always gets the same photo. */
function hashIndex(key: string, length: number) {
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % length;
}

/** Every photo for a slug, in variant order. Empty when none exists. */
export function imagesFor(group: ImageGroup, slug: string): PageImage[] {
  return REGISTRY[group].get(slug) ?? [];
}

/** The nth photo for a slug (0-based), or undefined. */
export function imageFor(group: ImageGroup, slug: string, index = 0): PageImage | undefined {
  return imagesFor(group, slug)[index];
}

/** A photo by its source stem (e.g. "denial-management-1"). Throws on an unknown key. */
export function imageByKey(key: string): PageImage {
  const image = BY_KEY.get(key);
  if (!image) {
    throw new Error(
      `[images] Unknown image key "${key}". Valid keys are the entries of ALT in src/lib/images.ts.`,
    );
  }
  return image;
}

/** A generic billing photo, chosen deterministically from `key`. */
export function fallbackImage(key: string): PageImage {
  return FALLBACKS[hashIndex(key, FALLBACKS.length)];
}

/**
 * The image a page should lead with: its own photo when one exists, otherwise a
 * stable pick from the generic pool. Never returns undefined, so callers can
 * rely on every page having a hero visual.
 */
export function heroImage(group: ImageGroup, slug: string): PageImage {
  return imageFor(group, slug, 0) ?? fallbackImage(`${group}/${slug}`);
}

/**
 * One image per slug for a card grid, in the order given.
 *
 * Slugs with their own photo get it; the rest draw from the generic pool, with
 * two rules that keep the filler from announcing itself inside a single
 * viewport: pool entries already used as a real image in this same grid are
 * dropped (otherwise e.g. Revenue Cycle Management and Charge Entry show the
 * identical photo two rows apart), and the remainder are walked in sequence
 * rather than hashed per-slug, so consecutive cards always differ.
 */
export function galleryImages(group: ImageGroup, slugs: string[]): PageImage[] {
  const own = slugs.map((slug) => imageFor(group, slug, 0));
  const taken = new Set(own.filter((image): image is PageImage => !!image));
  const available = FALLBACKS.filter((image) => !taken.has(image));
  // If a grid somehow claims the whole pool, repeating beats rendering nothing.
  const pool = available.length > 0 ? available : FALLBACKS;

  let cursor = hashIndex(`${group}:${slugs.join(',')}`, pool.length);
  return own.map((image) => image ?? pool[cursor++ % pool.length]);
}
