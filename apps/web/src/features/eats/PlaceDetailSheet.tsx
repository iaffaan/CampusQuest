import { useEffect, useRef } from 'react';
import { priceRange, type Place } from '../../lib/mockPlaces';
import './sheet.css';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function PlaceDetailSheet({
  place,
  onDismiss,
}: {
  place: Place;
  onDismiss: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="place-title"
      className="place-sheet max-h-none h-dvh w-md max-w-[95vw] ml-auto border-l-4 border-pixel bg-card text-ink backdrop:bg-black/55"
      onClose={(event) => {
        if (!event.currentTarget.open) onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="min-h-full p-5 wrap-anywhere sm:p-7">
        <header className="flex items-center justify-between gap-2">
          <span className="badge text-gold-xp capitalize">{place.category}</span>
          <strong>{priceRange(place)}</strong>
          <button
            type="button"
            aria-label="Close details"
            className="size-11 cursor-pointer border-2 border-pixel bg-surface text-2xl"
            onClick={() => ref.current?.close()}
          >
            ×
          </button>
        </header>
        <h2 id="place-title" className="mt-5 text-base">
          {place.name}
        </h2>
        <p className="my-2">{place.description}</p>
        <p className="font-bold text-muted">{place.address}</p>
        <h3>Daily hours</h3>
        <dl>
          {days.map((day, index) => {
            const hours = place.hours.find((h) => h.dayOfWeek === index);
            return (
              <div key={day} className="flex flex-wrap justify-between gap-x-2 py-0.5">
                <dt>{day}</dt>
                <dd className="text-muted tabular-nums">
                  {hours ? (
                    <>
                      {hours.openTime} – {hours.closeTime}
                      {hours.crossesMidnight ? ' (+1 day)' : ''}
                    </>
                  ) : (
                    'Not listed'
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
        <h3>{place.category === 'food' ? 'Menu' : 'Items'}</h3>
        {place.items.length ? (
          <ul>
            {place.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2 py-1">
                {item.name}
                <strong>₹{item.priceInr}</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p>No items listed.</p>
        )}
        <h3>Campus Lore</h3>
        <p className="mb-3 text-muted">
          No stories yet. Contributions, maps and game visits are coming soon.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {['Add Lore', 'Add Photo', 'Show on Map', 'Visit in Game'].map((label) => (
            <button
              key={label}
              type="button"
              disabled
              className="min-h-11 cursor-not-allowed border-2 border-muted bg-surface px-1 font-bold text-muted"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
