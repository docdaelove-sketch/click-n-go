export type Lang = 'en' | 'ms' | 'zh' | 'ko';

/** One piece of copy in every supported language. */
export type Tx = Record<Lang, string>;

export const LANG_OPTIONS: { code: Lang; label: string; htmlLang: string }[] = [
  { code: 'en', label: 'EN', htmlLang: 'en' },
  { code: 'ms', label: 'BM', htmlLang: 'ms' },
  { code: 'zh', label: '中文', htmlLang: 'zh-Hans' },
  { code: 'ko', label: '한국어', htmlLang: 'ko' },
];

export function t(lang: Lang, copy: Tx): string {
  return copy[lang] ?? copy.en;
}

const STORAGE_KEY = 'cng-lang';

export function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const fromQuery = new URLSearchParams(window.location.search).get('lang');
  const valid = (v: string | null): v is Lang => !!v && LANG_OPTIONS.some((o) => o.code === v);
  if (valid(fromQuery)) return fromQuery;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (valid(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  return 'en';
}

export function persistLang(lang: Lang) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage blocked */
  }
  const opt = LANG_OPTIONS.find((o) => o.code === lang);
  document.documentElement.lang = opt?.htmlLang ?? 'en';
}
