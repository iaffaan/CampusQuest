import { useState } from 'react';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';

export default function EatsPage() {
  const [selected, setSelected] = useState<Place | null>(null);
  return (
    <section>
      <header className="mb-6 flex items-center gap-4 border-b-4 border-pixel pb-4">
        <img src={maggi} alt="" className="sprite w-16 sm:w-24" />
        <div>
          <h2 className="sm:text-xl">Campus &amp; Jhalwa Eats</h2>
          <p className="mt-2 text-muted">
            Food &amp; essentials · {mockPlaces.length} places · Sample availability
          </p>
        </div>
      </header>
      <ul className="grid gap-5 pb-8 md:grid-cols-2">
        {mockPlaces.map((place) => (
          <li key={place.slug}>
            <PlaceCard place={place} onSelect={() => setSelected(place)} />
          </li>
        ))}
      </ul>
      {selected && <PlaceDetailSheet place={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
