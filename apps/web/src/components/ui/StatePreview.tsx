import { useState } from 'react';
import { EmptyState } from './EmptyStateCard';
import { LoadingState, type StateView } from './RetroSkeleton';
import PixelIcon from '../PixelIcon';
import './preview.css';

const views = ['map', 'eats', 'profile', 'leaderboard'] as const;

export default function StatePreview() {
  const [view, setView] = useState<StateView>('map');
  const [night, setNight] = useState(document.documentElement.dataset.theme === 'night');
  const [message, setMessage] = useState('');
  return (
    <main className="cq-preview">
      <header>
        <strong>CampusQuest</strong>
        <button
          type="button"
          aria-label="Night mode"
          aria-pressed={night}
          onClick={() => {
            document.documentElement.dataset.theme = night ? 'day' : 'night';
            setNight(!night);
          }}
        >
          <PixelIcon name={night ? 'sun' : 'moon'} />
        </button>
      </header>
      <div className="cq-hero">
        <h1>State preview</h1>
      </div>
      <div className="cq-views" role="group" aria-label="Campus view">
        {views.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={view === name}
            onClick={() => {
              setView(name);
              setMessage('');
            }}
          >
            {name === 'leaderboard' ? (
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M1 7h4v8H1z M6 1h4v14H6z M11 10h4v5h-4z" />
              </svg>
            ) : (
              <PixelIcon name={name} />
            )}
            {name}
          </button>
        ))}
      </div>
      <div className="cq-pair">
        <section>
          <h2>01 / Loading</h2>
          <LoadingState view={view} />
        </section>
        <section>
          <h2>02 / Empty</h2>
          <EmptyState
            view={view}
            onAction={() => setMessage('Preview action triggered for ' + view + '.')}
          />
        </section>
      </div>
      <p aria-live="polite">{message}</p>
    </main>
  );
}
