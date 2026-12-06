import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import useAction from '../../hooks/useAction.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Pagination from '../../components/Pagination.jsx';
import { api, toQuery } from '../../services/api.js';
import { formatDate, imageOf } from '../../services/format.js';

export default function Trips() {
  const [filters, setFilter] = useFilters({});
  const request = useFetch(`/trips${toQuery(filters)}`);
  const { busy, run } = useAction();

  const remove = (trip) => {
    if (!window.confirm(`Delete the trip "${trip.title}" and its itinerary?`)) return;
    run(async () => {
      await api.delete(`/trips/${trip._id}`);
      if (request.data.trips.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, 'Trip deleted');
  };

  return (
    <>
      <PageHeader title="My trips">
        <Link className="btn btn-primary" to="/trips/new">New trip</Link>
      </PageHeader>
      <AsyncContent request={request}>
        {(data) => data.trips.length ? (
          <>
            <div className="row g-3">
              {data.trips.map((trip) => (
                <div className="col-md-6 col-xl-4" key={trip._id}>
                  <div className="card h-100 overflow-hidden">
                    <img className="card-image" src={imageOf(trip.destinationId)} alt={trip.destinationId?.name || ''} />
                    <div className="card-body">
                      <h3 className="h6">{trip.title}</h3>
                      <p className="small text-muted">{trip.destinationId?.name} &middot; {formatDate(trip.startDate)} to {formatDate(trip.endDate)} &middot; {trip.travellers.length} traveller(s)</p>
                      <div className="d-flex gap-2">
                        <Link className="btn btn-sm btn-primary" to={`/trips/${trip._id}`}>Itinerary</Link>
                        <Link className="btn btn-sm btn-outline-primary" to={`/trips/${trip._id}/edit`}>Edit</Link>
                        <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(trip)}>Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
          </>
        ) : <EmptyState message="You have not planned any trips yet"><Link className="btn btn-primary" to="/trips/new">Plan your first trip</Link></EmptyState>}
      </AsyncContent>
    </>
  );
}
