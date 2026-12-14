import PageBanner from '../../components/PageBanner';
import RetroCard from '../../components/RetroCard';
export default function MapPage() {
  return (
    <section className="space-y-8">
      <PageBanner area="Map">
        <h2>Interactive Campus Map</h2>
        <p>Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots.</p>
      </PageBanner>

      <RetroCard className="text-center">
        <div>
          <p>Map Canvas Ready</p>
          <p>Week 2 map pins, walking routes, and layer filters will mount here.</p>
        </div>
      </RetroCard>
    </section>
  );
}
