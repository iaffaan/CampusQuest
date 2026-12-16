import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { EmptyState, EmptyStateCard } from './EmptyStateCard';
import { LoadingState, RetroSkeleton, SkeletonCard } from './RetroSkeleton';

describe('retro states', () => {
  for (const view of ['map', 'eats', 'profile', 'leaderboard'] as const) {
    it(`announces ${view} once and hides decorative placeholders`, () => {
      const html = renderToStaticMarkup(<LoadingState view={view} />);
      expect(html.match(/role="status"/g)).toHaveLength(1);
      expect(html).toContain('aria-busy="true"');
      expect(html).toContain(`Loading ${view}`);
      expect(html).toContain('<div aria-hidden="true">');
    });

    it(`only offers an action for ${view} with a supplied callback`, () => {
      expect(renderToStaticMarkup(<EmptyState view={view} />)).not.toContain('<button');
      const html = renderToStaticMarkup(<EmptyState view={view} onAction={() => {}} />);
      expect(html).toContain('nes-container');
      expect(html).toContain('nes-btn');
      expect(html).toContain('type="button"');
    });
  }

  it('accepts custom content and dimensions', () => {
    const html = renderToStaticMarkup(
      <SkeletonCard>
        <RetroSkeleton shape="avatar" width={32} height={40} />
      </SkeletonCard>,
    );
    expect(html).toContain('width:32px;height:40px');
    const empty = renderToStaticMarkup(
      <EmptyStateCard title="Lost signal" description="Try again later." icon={<span>!</span>} />,
    );
    expect(empty).toContain('Lost signal');
    expect(empty).toContain('<span>!</span>');
  });
});
