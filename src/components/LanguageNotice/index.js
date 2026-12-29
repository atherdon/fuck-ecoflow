import React from 'react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';

const DOCS_PREFIX = '@site/docs/';
const localePrefix = (locale) =>
  `@site/i18n/${locale}/docusaurus-plugin-content-docs/current/`;
const UK_PREFIX = localePrefix('uk');
const FR_PREFIX = localePrefix('fr');

// Shows one line above a doc page about its other languages:
// - English page with a Ukrainian version: link to it (and back from /uk/)
// - Ukrainian-only page on the English site: say there is no English version
// - /uk/ page that is not translated yet: say the original is shown
// - /fr/ page with a French translation: links to the English (and Ukrainian) version
// - /fr/ page that is not translated yet: say the original is shown
// - English or /uk/ page with a French translation: link to it
export default function LanguageNotice() {
  const { metadata } = useDoc();
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const status = usePluginData('i18n-status') ?? {};
  const { createUrl } = useAlternatePageUtils();

  const source = metadata.source ?? '';
  const inUkFolder = source.startsWith(UK_PREFIX);
  const inFrFolder = source.startsWith(FR_PREFIX);
  const relative = source
    .replace(UK_PREFIX, '')
    .replace(FR_PREFIX, '')
    .replace(DOCS_PREFIX, '');
  const translated = (status.translated ?? []).includes(relative);
  const ukrainianOnly = (status.ukrainianOnly ?? []).includes(relative);
  const frenchTranslated = (status.frenchTranslated ?? []).includes(relative);
  const hasUkrainian = translated || ukrainianOnly;

  const link = (locale, lang, label) => (
    <a href={createUrl({ locale, fullyQualified: false })} lang={lang}>
      {label}
    </a>
  );

  const lines = [];
  if (currentLocale === 'en' && translated) {
    lines.push(
      <>
        <Translate id="languageNotice.en.translated">
          This page is also available in Ukrainian.
        </Translate>{' '}
        {link('uk', 'uk', 'Читати українською →')}
      </>,
    );
  } else if (currentLocale === 'en' && ukrainianOnly) {
    lines.push(
      <Translate id="languageNotice.en.ukrainianOnly">
        This page is written in Ukrainian. There is no English version yet.
      </Translate>,
    );
  } else if (currentLocale === 'uk' && inUkFolder && translated) {
    lines.push(
      <>
        <Translate id="languageNotice.uk.translated">
          This page is also available in English.
        </Translate>{' '}
        {link('en', 'en', 'Read in English →')}
      </>,
    );
  } else if (currentLocale === 'uk' && !inUkFolder) {
    lines.push(
      <Translate id="languageNotice.uk.notTranslated">
        This page has no Ukrainian version yet, so the original is shown.
      </Translate>,
    );
  } else if (currentLocale === 'fr' && inFrFolder) {
    lines.push(
      <>
        <Translate id="languageNotice.fr.translated">
          This page is also available in English.
        </Translate>{' '}
        {link('en', 'en', 'Read in English →')}
        {hasUkrainian && (
          <>
            {' · '}
            {link('uk', 'uk', 'Читати українською →')}
          </>
        )}
      </>,
    );
  } else if (currentLocale === 'fr' && !inFrFolder) {
    lines.push(
      <Translate id="languageNotice.fr.notTranslated">
        This page has no French version yet, so the original is shown.
      </Translate>,
    );
  }

  if (
    frenchTranslated &&
    (currentLocale === 'en' || (currentLocale === 'uk' && inUkFolder))
  ) {
    lines.push(
      <>
        <Translate id="languageNotice.alsoFrench">
          This page is also available in French.
        </Translate>{' '}
        {link('fr', 'fr', 'Lire en français →')}
      </>,
    );
  }

  if (!lines.length) return null;
  return (
    <div
      className="alert alert--secondary margin-bottom--md"
      role="note"
      style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
    >
      {lines.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
    </div>
  );
}
