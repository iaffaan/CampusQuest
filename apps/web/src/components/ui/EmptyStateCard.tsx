import type { ReactNode } from 'react';
import sign from '../../../../../assets/sprites/campus-signpost.png';
import noodles from '../../../../../assets/sprites/maggi-bowl.png';
import scroll from '../../../../../assets/sprites/quest-scroll.png';
import coin from '../../../../../assets/sprites/xp-coin.png';
import RetroCard from '../RetroCard';
import RetroButton from '../RetroButton';
import type { StateView } from './RetroSkeleton';
import '../../styles/retro-states.css';

export interface EmptyStateCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyStateCard({ icon, title, description, action }: EmptyStateCardProps) {
  return (
    <RetroCard className="cq-empty">
      <div className="cq-emblem" aria-hidden="true">
        {icon}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      {action && (
        <RetroButton variant="primary" onClick={action.onClick}>
          {action.label}
        </RetroButton>
      )}
    </RetroCard>
  );
}

const presets = {
  map: {
    art: sign,
    title: 'No pins in sight',
    description: 'No campus spots match these filters. Clear them to see all of IIITA.',
    label: 'Reset filters',
  },
  eats: {
    art: noodles,
    title: 'No bites found',
    description: 'Nothing matches your search. Try chai at Jhalwa or Maggi near BH1.',
    label: 'Clear search',
  },
  profile: {
    art: scroll,
    title: 'Quest log empty',
    description: 'Visit your first campus landmark to start collecting badges.',
    label: 'Explore map',
  },
  leaderboard: {
    art: coin,
    title: 'First place is open',
    description: 'No one has earned XP this week. Finish a campus quest to claim the top spot.',
    label: 'Find a quest',
  },
};

export function EmptyState({ view, onAction }: { view: StateView; onAction?: () => void }) {
  const { art, title, description, label } = presets[view];
  return (
    <EmptyStateCard
      icon={<img src={art} alt="" />}
      title={title}
      description={description}
      action={onAction ? { label, onClick: onAction } : undefined}
    />
  );
}
