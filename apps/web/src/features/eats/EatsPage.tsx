import { useState } from 'react';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import CampusBanner from '../../components/CampusBanner';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [selected, select] = useState<Place | null>(null);
  return (
    <section>
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Find a snack, a study spot or a late-night stop. Opening status is illustrative.
      </CampusBanner>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mockPlaces.map((place) => (
          <li key={place.slug} className="min-w-0">
            <PlaceCard place={place} onSelect={() => select(place)} />
          </li>
        ))}
      </ul>
      {selected && <PlaceDetailSheet place={selected} onClose={() => select(null)} />}
    </section>
  );
}
