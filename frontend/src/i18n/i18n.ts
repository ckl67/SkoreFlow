//cspell:words Lngs
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';

export default i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: 'fr', // Set the language for the test ('fr', 'en', 'de')
    fallbackLng: 'en', // Fallback language used if a translation key is missing in the active language
    ns: ['common', 'scores', 'composers', 'legal'], // Declare the list of namespaces
    defaultNS: 'common', //Defines the default namespace used when no namespace is specified.
    //Tells i18next-http-backend the URL to call via `fetch()` to retrieve each translation file.
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    // Controls the output of special characters
    // { "greeting": "Bonjour {{name}}" }
    // t('greeting', { name: 'Christian' }).
    interpolation: {
      escapeValue: false, // React already protects against XSS
    },
  });
