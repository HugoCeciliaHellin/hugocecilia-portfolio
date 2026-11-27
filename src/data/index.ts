import type { Locale } from '../i18n/ui';
import type { Content } from './types';
import en from './content.en';
import es from './content.es';

const byLocale: Record<Locale, Content> = { en, es };

export function getContent(lang: Locale): Content {
  return byLocale[lang];
}
