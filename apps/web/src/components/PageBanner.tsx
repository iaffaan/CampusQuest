import type { ReactNode } from 'react';
import tower from '../../../../assets/sprites/clocktower.png';
import RetroCard from './RetroCard';

export default function PageBanner({ area, children }: { area: string; children: ReactNode }) {
  return (
    <RetroCard className="banner">
      <span className="pixel text-[10px] uppercase">Jhalwa Edition / {area}</span>
      {children}
      <img src={tower} alt="" className="absolute right-[6%] bottom-4 w-20 sm:w-36" />
    </RetroCard>
  );
}
