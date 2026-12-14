import PageBanner from '../../components/PageBanner';

import type { UserRole } from '../../components/Navbar';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  return (
    <section className="space-y-8">
      <PageBanner area="Profile">
        <h2>Explorer Profile</h2>
        <p>Track earned XP, discovered campus pins, and saved food spots.</p>
        <div className="mt-4 flex gap-2">
          <span>Active Role:</span>
          <span className="font-semibold capitalize text-open-green">{role}</span>
        </div>
      </PageBanner>
    </section>
  );
}
