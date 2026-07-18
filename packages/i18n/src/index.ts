import en from "./locales/en.json";

export const resources = {
  en: { translation: en },
} as const;

export const defaultLocale = "en";
export type Locale = keyof typeof resources;
export { en };
