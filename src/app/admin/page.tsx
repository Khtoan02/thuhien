import { getAdminSession } from '@/lib/auth';
import { getPagesConfig } from '@/lib/config';
import { BookingRecord, EvaluationRecord, listDocuments } from '@/lib/firestore';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  const { pages } = await getPagesConfig();

  if (!session) {
    return (
      <AdminDashboard
        initialAuthenticated={false}
        initialPages={pages}
        initialEvaluations={[]}
        initialBookings={[]}
      />
    );
  }

  const [evaluations, bookings] = await Promise.all([
    listDocuments<EvaluationRecord>('evaluations', 100),
    listDocuments<BookingRecord>('bookings', 100),
  ]);

  return (
    <AdminDashboard
      initialAuthenticated={true}
      username={session.username}
      initialPages={pages}
      initialEvaluations={evaluations}
      initialBookings={bookings}
    />
  );
}
