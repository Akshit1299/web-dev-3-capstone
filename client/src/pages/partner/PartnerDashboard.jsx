import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import StatCards from '../../components/StatCards.jsx';
import StatusSummary from '../../components/StatusSummary.jsx';
import BookingTable from '../../components/BookingTable.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { money } from '../../services/format.js';

export default function PartnerDashboard() {
  const request = useFetch('/dashboard/partner');

  return (
    <>
      <PageHeader title="Provider dashboard">
        <Link className="btn btn-primary" to="/manage/packages/new">Add package</Link>
      </PageHeader>
      <AsyncContent request={request}>
        {({ stats, statusCounts, recent }) => (
          <>
            <StatCards items={[['Packages', stats.packages], ['Bookings', stats.bookings], ['Reviews', stats.reviews], ['Test earnings', money(stats.earnings)]]} />
            <StatusSummary counts={statusCounts} />
            <h3 className="h6">Recent booking requests</h3>
            {recent.length ? <BookingTable bookings={recent} showTraveller /> : <EmptyState message="No booking requests yet" />}
          </>
        )}
      </AsyncContent>
    </>
  );
}
