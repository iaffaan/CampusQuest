import type { Place } from '../../lib/mockPlaces';
import chai from '../../../../../assets/sprites/kulhad-chai.png';
import canteen from '../../../../../assets/sprites/night-canteen.png';
import library from '../../../../../assets/sprites/library-book.png';
import bench from '../../../../../assets/sprites/campus-bench.png';
import sign from '../../../../../assets/sprites/campus-signpost.png';
import cc from '../../../../../assets/sprites/cc3-building.png';

const icons: Record<string, string> = { food: chai, study: library, hangout: bench, campus: cc };
function price(place: Place) {
  const prices = place.items.map((item) => item.priceInr);
  if (!prices.length)
    return place.avgCostForTwo ? '₹' + place.avgCostForTwo + ' for two' : 'No prices listed';
  const low = Math.min(...prices),
    high = Math.max(...prices);
  return low === high ? '₹' + low : '₹' + low + ' – ₹' + high;
}
export default function PlaceCard({ place, onSelect }: { place: Place; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSelect}
      className="flex h-full w-full flex-col gap-3 border-2 border-pixel bg-card p-4 text-left shadow-[4px_4px_var(--shadow)] transition hover:-translate-y-1 hover:border-ink focus-visible:outline-4"
    >
      <span className="flex w-full flex-wrap items-center justify-between gap-2">
        <span className="bg-sky px-2 py-1 text-xs font-bold uppercase tracking-widest">
          {place.category}
        </span>
        <span className={place.isLateNight ? 'text-open-green' : 'text-closed-red'}>
          {place.isLateNight ? '● Open' : '○ Closed'}
        </span>
      </span>
      <img
        alt=""
        className="sprite w-14"
        src={
          place.category === 'food' && place.isLateNight ? canteen : (icons[place.category] ?? sign)
        }
      />
      <strong className="text-xl leading-tight">{place.name}</strong>
      <span className="text-muted">{place.zone}</span>
      <span className="mt-auto flex w-full justify-between border-t border-pixel pt-3 font-bold">
        {price(place)}
        <span aria-hidden="true">→</span>
      </span>
    </button>
  );
}
