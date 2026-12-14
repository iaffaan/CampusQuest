import PageBanner from '../../components/PageBanner';
import RetroCard from '../../components/RetroCard';
import landmark from '../../../../../assets/sprites/cc3-building.png';
import scroll from '../../../../../assets/sprites/quest-scroll.png';
import pack from '../../../../../assets/sprites/fresher-backpack.png';
export default function ExplorePage() {
  return (
    <section className="space-y-8">
      <PageBanner area="Explore">
        <h2>Explore Jhalwa &amp; IIITA</h2>
        <p>Discover campus quests, hidden study corners, and verified local guides.</p>
      </PageBanner>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          {
            icon: landmark,
            title: 'Campus Landmarks',
            desc: 'CC3, Library, SAC, and academic blocks.',
          },
          {
            icon: scroll,
            title: 'Active Quests',
            desc: 'Weekly scavenger challenges for freshers & seniors.',
          },
          {
            icon: pack,
            title: 'Student Tips',
            desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.',
          },
        ].map((card) => (
          <RetroCard key={card.title}>
            <img className="mb-5 w-12" src={card.icon} alt="" />
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
