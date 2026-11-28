/**
 * Career timeline — shown in the "Path / Trayectoria" section of the home page.
 *
 * HOW TO ADD AN ENTRY: append one object to the `timeline` array below (keep it in
 * chronological order, oldest first). Every text field has an `en` and an `es` version.
 * Set `current: true` on the entry that represents "now" — it gets the pulsing dot.
 * See README → "Editing the timeline / Editar la línea de tiempo".
 */
import type { Locale } from '../i18n/ui';

export type TimelineType = 'education' | 'work' | 'milestone';

export interface TimelineEntry {
  /** Unique, stable id (used as the HTML id). */
  id: string;
  /** Human-readable period, per language, e.g. "2023 – 2025". */
  period: Record<Locale, string>;
  /** Machine-readable start (YYYY or YYYY-MM) for the <time> element. */
  start: string;
  title: Record<Locale, string>;
  /** Organisation / place: a plain string, or per-language if it needs translating. */
  org?: string | Record<Locale, string>;
  description: Record<Locale, string>;
  type: TimelineType;
  /** Optional link (e.g. a project case study or the organisation's site). */
  link?: { href: string; label: Record<Locale, string> };
  /** Highlight as the current status (pulsing dot). */
  current?: boolean;
}

export const timeline: TimelineEntry[] = [
  {
    id: 'daw',
    period: { en: '2023 – 2025', es: '2023 – 2025' },
    start: '2023-09',
    title: {
      en: 'Higher Diploma in Web Application Development (DAW)',
      es: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
    },
    org: 'Instituto Nebrija · Madrid',
    description: {
      en: 'Full-stack foundations. GPA 8.23/10. Final project: Padeliox.',
      es: 'Base full-stack. Nota media 8,23/10. Proyecto final: Padeliox.',
    },
    type: 'education',
    link: { href: 'projects/padeliox/', label: { en: 'Padeliox case study', es: 'Caso Padeliox' } },
  },
  {
    id: 'getecom',
    period: { en: 'Feb – Jun 2025', es: 'feb. – jun. 2025' },
    start: '2025-02',
    title: { en: 'Software Engineer Intern', es: 'Ingeniero de Software en prácticas' },
    org: 'Getecom · Madrid',
    description: {
      en: 'Network-monitoring dashboards and Django REST APIs for telemetry.',
      es: 'Paneles de monitorización de red y APIs REST en Django para telemetría.',
    },
    type: 'work',
  },
  {
    id: 'ysj',
    period: { en: '2025 – 2026', es: '2025 – 2026' },
    start: '2025-09',
    title: {
      en: 'BSc (Hons) Software Engineering — First Class',
      es: 'BSc (Hons) Software Engineering — First Class',
    },
    org: 'York St John University · UK',
    description: {
      en: 'Direct entry to final year. Final Year Project: Asterion One.',
      es: 'Acceso directo al último curso. TFG: Asterion One.',
    },
    type: 'education',
    link: { href: 'projects/asterion-one/', label: { en: 'Asterion One case study', es: 'Caso Asterion One' } },
  },
  {
    id: 'now',
    period: { en: 'Now', es: 'Ahora' },
    start: '2026-06',
    title: { en: 'Looking for a job', es: 'Buscando trabajo' },
    org: { en: 'Madrid · Remote', es: 'Madrid · Remoto' },
    description: {
      en: 'Available immediately for a junior software engineering role.',
      es: 'Disponible de inmediato para un puesto de ingeniero de software junior.',
    },
    type: 'milestone',
    current: true,
  },
];
