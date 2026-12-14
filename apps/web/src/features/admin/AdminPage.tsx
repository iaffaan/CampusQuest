import PageBanner from '../../components/PageBanner';
import RetroCard from '../../components/RetroCard';
export default function AdminPage() {
  return (
    <section className="space-y-8">
      <PageBanner area="Admin">
        <h2>Moderator Console</h2>
        <p>Review community location submissions, verify campus updates, and manage quests.</p>
      </PageBanner>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <RetroCard>
          <h3>Pending Spot Approvals</h3>
          <p>Moderation queue module mounts here.</p>
        </RetroCard>
        <RetroCard>
          <h3>Quest Management</h3>
          <p>Create and schedule campus challenges.</p>
        </RetroCard>
      </div>
    </section>
  );
}
