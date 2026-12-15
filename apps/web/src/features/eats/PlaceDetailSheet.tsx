import { useEffect, useRef } from 'react';
import type { Place } from '../../lib/mockPlaces';
import './sheet.css';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export default function PlaceDetailSheet({
  place,
  onClose,
}: {
  place: Place;
  onClose: () => void;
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
      className="place-sheet"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="min-h-full px-5 pb-10">
        <header className="sticky top-0 flex items-center justify-between bg-card py-3">
          <span className="text-sm font-bold uppercase tracking-widest">{place.category}</span>
          <button type="button" className="border-2 border-pixel px-3 py-2" onClick={onClose}>
            Close ×
          </button>
        </header>
        <h2 id="place-title" className="text-base leading-relaxed">
          {place.name}
        </h2>
        <p className="my-3">{place.description}</p>
        <p className="font-bold text-gold-xp">{place.address}</p>
        <h3>Hours</h3>
        <dl>
          {days.map((day, i) => {
            const slot = place.hours.find((h) => h.dayOfWeek === i);
            return (
              <div key={day} className="flex flex-wrap justify-between gap-x-2 py-1">
                <dt>{day}</dt>
                <dd>
                  {slot
                    ? slot.openTime +
                      ' – ' +
                      slot.closeTime +
                      (slot.crossesMidnight ? ' (+1 day)' : '')
                    : 'Not listed'}
                </dd>
              </div>
            );
          })}
        </dl>
        <h3>{place.category === 'food' ? 'Menu' : 'Items'}</h3>
        {place.items.length ? (
          <ul>
            {place.items.map((item) => (
              <li className="flex justify-between gap-2 py-1" key={item.id}>
                <span>{item.name}</span>
                <strong>₹{item.priceInr}</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p>No items listed.</p>
        )}
        <h3>Campus Lore</h3>
        <p>Stories, photos and map actions are coming soon.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Add Lore', 'Add Photo', 'Show on Map', 'Visit in Game'].map((label) => (
            <button
              type="button"
              key={label}
              disabled
              className="border border-muted px-3 py-2 text-muted"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
