import useFetch from '../../hooks/useFetch.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import StatCards from '../../components/StatCards.jsx';
import StatusSummary from '../../components/StatusSummary.jsx';
import BookingTable from '../../components/BookingTable.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { money } from '../../services/format.js';

export default function AdminDashboard() {
  const request = useFetch('/dashboard/admin');

  return (
    <>
      <PageHeader title="Admin reports" />
      <AsyncContent request={request}>
        {({ stats, roleCounts, statusCounts, topPackages, recent }) => (
          <>
            <StatCards items={[['Users', stats.users], ['Destinations', stats.destinations], ['Packages', stats.packages], ['Bookings', stats.bookings], ['Test revenue', money(stats.revenue)]]} />
            <div className="row g-3">
              <div className="col-lg-6"><StatusSummary counts={statusCounts} /></div>
              <div className="col-lg-6">
                <div className="card p-3 mb-4">
                  <h3 className="h6">Users by role</h3>
                  <ul className="list-group list-group-flush">
                    {Object.entries(roleCounts).map(([role, count]) => (
                      <li className="list-group-item d-flex justify-content-between px-0 text-capitalize" key={role}><span>{role}</span><strong>{count}</strong></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <h3 className="h6">Most booked packages</h3>
            <div className="card table-responsive mb-4">
              <table className="table mb-0">
                <thead><tr><th>Package</th><th>Bookings</th><th>Test revenue</th></tr></thead>
                <tbody>
                  {topPackages.map((item) => <tr key={item.id}><td>{item.title}</td><td>{item.bookings}</td><td>{money(item.revenue)}</td></tr>)}
                </tbody>
              </table>
            </div>
            <h3 className="h6">Recent bookings</h3>
            {recent.length ? <BookingTable bookings={recent} showTraveller /> : <EmptyState message="No bookings yet" />}
          </>
        )}
      </AsyncContent>
    </>
  );
}
