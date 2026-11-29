import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './i18n/en.json';
import pt from './i18n/pt.json';

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    pt: { translation: pt },
  },
  lng: saved === 'en' || saved === 'pt' ? saved : 'pt', // idioma padrão
  fallbackLng: 'pt',
  interpolation: {
    escapeValue: false, // React já faz a sanitização
  },
});

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng === 'en' ? 'en' : 'pt-BR';
};
syncHtmlLang(i18n.language);
i18n.on('languageChanged', syncHtmlLang);

export default i18n;
