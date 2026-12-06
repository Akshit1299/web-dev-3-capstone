import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import StatCards from '../../components/StatCards.jsx';
import BookingTable from '../../components/BookingTable.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { formatDate } from '../../services/format.js';

export default function TravellerDashboard() {
  const { user } = useAuth();
  const request = useFetch('/dashboard/traveller');

  return (
    <>
      <PageHeader title={`Welcome, ${user.name}`}>
        <Link className="btn btn-primary" to="/trips/new">Plan a new trip</Link>
      </PageHeader>
      <AsyncContent request={request}>
        {({ stats, upcomingTrips, recent }) => (
          <>
            <StatCards items={[['Trips', stats.trips], ['Bookings', stats.bookings], ['Saved places', stats.saved], ['Reviews', stats.reviews]]} />
            <h3 className="h6">Upcoming trips</h3>
            {upcomingTrips.length ? (
              <div className="list-group mb-4">
                {upcomingTrips.map((trip) => (
                  <Link className="list-group-item list-group-item-action" key={trip._id} to={`/trips/${trip._id}`}>
                    <strong>{trip.title}</strong>
                    <div className="small text-muted">{trip.destinationId?.name} &middot; {formatDate(trip.startDate)} to {formatDate(trip.endDate)}</div>
                  </Link>
                ))}
              </div>
            ) : <div className="mb-4"><EmptyState message="You have no upcoming trips" /></div>}
            <h3 className="h6">Recent bookings</h3>
            {recent.length ? <BookingTable bookings={recent} /> : (
              <EmptyState message="No bookings yet"><Link className="btn btn-outline-primary" to="/packages">Browse packages</Link></EmptyState>
            )}
          </>
        )}
      </AsyncContent>
    </>
  );
}
