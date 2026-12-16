import type { CSSProperties, ReactNode } from 'react';
import RetroCard from '../RetroCard';
import PixelIcon from '../PixelIcon';
import '../../styles/retro-states.css';

export type StateView = 'map' | 'eats' | 'profile' | 'leaderboard';
type Shape = 'line' | 'badge' | 'avatar' | 'box';

export function RetroSkeleton({
  shape = 'line',
  width,
  height,
}: {
  shape?: Shape;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
}) {
  return <span aria-hidden="true" className={`cq-block cq-${shape}`} style={{ width, height }} />;
}

export function SkeletonCard({ children }: { children: ReactNode }) {
  return <RetroCard className="cq-skeleton-card">{children}</RetroCard>;
}

function MapLayout() {
  return (
    <>
      <div className="cq-canvas">
        <div className="cq-zoom">
          <RetroSkeleton shape="box" />
          <RetroSkeleton shape="box" />
        </div>
        <div className="cq-locator">
          <PixelIcon name="pin" />
          Locating…
        </div>
      </div>
      <div className="cq-row">
        <RetroSkeleton shape="badge" />
        <RetroSkeleton width="42%" />
        <RetroSkeleton shape="box" />
      </div>
    </>
  );
}

function EatsLayout() {
  return (
    <div className="cq-places">
      {[72, 53, 65, 80].map((width) => (
        <div className="cq-place cq-row" key={width}>
          <RetroSkeleton shape="avatar" />
          <div className="cq-details">
            <RetroSkeleton width={width + '%'} />
            <div className="cq-row">
              <RetroSkeleton shape="badge" />
              <RetroSkeleton width="25%" height={8} />
            </div>
          </div>
          <RetroSkeleton shape="badge" />
        </div>
      ))}
    </div>
  );
}

function ProfileLayout() {
  return (
    <>
      <div className="cq-row">
        <RetroSkeleton shape="avatar" width={76} height={76} />
        <div className="cq-details">
          <RetroSkeleton width="75%" />
          <RetroSkeleton shape="badge" />
        </div>
      </div>
      <div className="cq-row">
        XP <RetroSkeleton width="100%" height={20} />
      </div>
      <div className="cq-grid">
        {Array.from({ length: 8 }, (_, i) => (
          <RetroSkeleton key={i} shape="box" width="100%" height={56} />
        ))}
      </div>
    </>
  );
}

function RankingLayout() {
  return (
    <>
      {[65, 45, 74, 53, 60].map((width, i) => (
        <div className="cq-row cq-rank" key={width}>
          <span>#{i + 1}</span>
          <div className="cq-details">
            <RetroSkeleton width={width + '%'} />
          </div>
          <RetroSkeleton shape="badge" />
          XP
        </div>
      ))}
    </>
  );
}

const layouts = {
  map: MapLayout,
  eats: EatsLayout,
  profile: ProfileLayout,
  leaderboard: RankingLayout,
};

export function LoadingState({ view, label }: { view: StateView; label?: string }) {
  const Layout = layouts[view];
  return (
    <div role="status" aria-busy="true" className="cq-loading">
      <span className="sr-only">{label ?? `Loading ${view}`}</span>
      <div aria-hidden="true">
        <SkeletonCard>
          <Layout />
        </SkeletonCard>
      </div>
    </div>
  );
}
