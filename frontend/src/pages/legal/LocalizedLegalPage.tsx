import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';

interface LocalizedLegalPageProps {
  en: ComponentType;
  fr: ComponentType;
}

export function LocalizedLegalPage({
  en: EnglishPage,
  fr: FrenchPage,
}: LocalizedLegalPageProps) {
  const { i18n } = useTranslation();

  // Standardizes 'fr', 'fr-FR', etc. to 'fr'; otherwise, English is used by default
  const isFrench = (i18n.resolvedLanguage ?? i18n.language ?? 'en')
    .toLowerCase()
    .startsWith('fr');

  return isFrench ? <FrenchPage /> : <EnglishPage />;
}
