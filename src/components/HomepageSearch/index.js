import { useState } from 'react';
import { useHistory } from '@docusaurus/router';
import Translate, { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './styles.module.css';

export default function HomepageSearch() {
  const history = useHistory();
  const searchPath = useBaseUrl('/search');
  const [query, setQuery] = useState('');

  const suggestions = [
    {
      label: translate({
        id: 'homepageSearch.chip.ecoflow.label',
        message: 'EcoFlow',
      }),
      q: translate({
        id: 'homepageSearch.chip.ecoflow.query',
        message: 'ecoflow',
      }),
    },
    {
      label: translate({
        id: 'homepageSearch.chip.case02.label',
        message: 'Case 02',
      }),
      q: translate({
        id: 'homepageSearch.chip.case02.query',
        message: 'case 02',
      }),
    },
    {
      label: translate({
        id: 'homepageSearch.chip.spec.label',
        message: 'Specification',
      }),
      q: translate({
        id: 'homepageSearch.chip.spec.query',
        message: 'specification',
      }),
    },
    {
      label: translate({
        id: 'homepageSearch.chip.antey.label',
        message: 'Antey Energy',
      }),
      q: translate({
        id: 'homepageSearch.chip.antey.query',
        message: 'antey',
      }),
    },
    {
      label: translate({
        id: 'homepageSearch.chip.battery.label',
        message: '60Ah',
      }),
      q: translate({
        id: 'homepageSearch.chip.battery.query',
        message: '60ah',
      }),
    },
  ];

  const navigateToSearch = (rawQuery) => {
    const trimmed = rawQuery.trim();
    const params = new URLSearchParams();
    if (trimmed) {
      params.set('q', trimmed);
    }
    const qs = params.toString();
    history.push(`${searchPath}${qs ? `?${qs}` : ''}`);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    navigateToSearch(query);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && query) {
      setQuery('');
    }
  };

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={onSubmit} role="search">
        <label className={styles.srOnly} htmlFor="homepage-search">
          <Translate id="homepageSearch.label">
            Search the Fuck Ecoflow documentation
          </Translate>
        </label>
        <div className={styles.field}>
          <span className={styles.icon} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M20 20l-3.5-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            id="homepage-search"
            className={styles.input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={translate({
              id: 'homepageSearch.placeholder',
              message: 'Search cases, specs, EcoFlow notes, batteries…',
            })}
            autoComplete="off"
          />
          <button className={styles.button} type="submit">
            <Translate id="homepageSearch.submit">Search</Translate>
          </button>
        </div>
      </form>
      <div className={styles.suggestions}>
        <span className={styles.suggestionLabel}>
          <Translate id="homepageSearch.tryLabel">Try</Translate>
        </span>
        {suggestions.map((item) => (
          <button
            key={item.q}
            type="button"
            className={styles.chip}
            onClick={() => navigateToSearch(item.q)}
          >
            {item.label}
          </button>
        ))}
        <span className={styles.hint}>
          <Translate id="homepageSearch.shortcutHint">
            or press Ctrl/⌘ + K in docs
          </Translate>
        </span>
      </div>
    </div>
  );
}
