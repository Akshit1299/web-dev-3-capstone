import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import BookingTable from '../../components/BookingTable.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Pagination from '../../components/Pagination.jsx';
import { toQuery } from '../../services/api.js';
import { BOOKING_STATUS } from '../../services/format.js';

export default function Bookings() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ status: '', search: '' });
  const request = useFetch(`/bookings${toQuery(filters)}`);
  const title = { traveller: 'My bookings', partner: 'Booking requests', admin: 'All bookings' }[user.role];

  return (
    <>
      <PageHeader title={title} />
      <div className="row g-2 mb-3">
        <div className="col-sm-6 col-lg-4">
          <input className="form-control" placeholder="Search by booking reference" aria-label="Search" value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
        </div>
        <div className="col-sm-4 col-lg-3">
          <select className="form-select text-capitalize" aria-label="Status" value={filters.status} onChange={(e) => setFilter({ status: e.target.value })}>
            <option value="">All statuses</option>
            {BOOKING_STATUS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <AsyncContent request={request}>
        {(data) => data.bookings.length ? (
          <>
            <BookingTable bookings={data.bookings} showTraveller={user.role !== 'traveller'} />
            <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
          </>
        ) : <EmptyState message="No bookings found" />}
      </AsyncContent>
    </>
  );
}
