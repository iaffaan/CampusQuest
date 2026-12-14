import PageBanner from '../../components/PageBanner';
import RetroCard from '../../components/RetroCard';
export default function EatsPage() {
  return (
    <section className="space-y-8">
      <PageBanner area="Eats">
        <h2>Campus &amp; Jhalwa Eats</h2>
        <p>Canteens, late-night maggi points, and budget-friendly spots rated by students.</p>
      </PageBanner>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {[
          { name: 'Night Canteen', tag: 'Open Late • On Campus' },
          { name: 'Jhalwa Food Lane', tag: 'Budget Picks • 5 min walk' },
        ].map((spot) => (
          <RetroCard key={spot.name}>
            <h3>{spot.name}</h3>
            <p>{spot.tag}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
