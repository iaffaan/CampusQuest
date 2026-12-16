import { priceRange, type Place } from '../../lib/mockPlaces';
import canteen from '../../../../../assets/sprites/night-canteen.png';
import chai from '../../../../../assets/sprites/kulhad-chai.png';
import sign from '../../../../../assets/sprites/campus-signpost.png';

const sprites: Record<string, string> = {
  'bh1-nescafe-night-canteen': canteen,
  'jhalwa-chauraha-chai-corner': chai,
};

export default function PlaceCard({ place, onSelect }: { place: Place; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSelect}
      className="retro-card flex h-full w-full cursor-pointer flex-col gap-4 text-left hover:border-gold-xp motion-safe:transition-transform motion-safe:hover:-translate-y-1"
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className="badge text-gold-xp capitalize">{place.category}</span>
        <span className={place.isOpen ? 'font-bold text-open-green' : 'font-bold text-closed-red'}>
          {place.isOpen ? '● Open' : '● Closed'}
        </span>
      </span>
      <span className="flex items-center gap-4">
        {place.category === 'essentials' ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="w-14 shrink-0 fill-closed-red sm:w-20"
          >
            <path d="M5 1h6v4h4v6h-4v4H5v-4H1V5h4z" />
          </svg>
        ) : (
          <img className="sprite w-14 shrink-0 sm:w-20" src={sprites[place.slug] ?? sign} alt="" />
        )}
        <span>
          <span className="block text-xl leading-tight font-bold">{place.name}</span>
          <span className="mt-1 block text-muted">{place.zone}</span>
        </span>
      </span>
      <span className="mt-auto flex w-full items-center justify-between border-t-2 border-dashed border-muted/30 pt-3 font-bold">
        {priceRange(place)}
        <span className="bg-[var(--sunlight)] px-3 py-1 text-[var(--on-sunlight)]">Details →</span>
      </span>
    </button>
  );
}
