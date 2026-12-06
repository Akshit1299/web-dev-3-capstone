import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Pagination from '../../components/Pagination.jsx';
import { api, toQuery } from '../../services/api.js';

export default function ManageDestinations() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ search: '' });
  const request = useFetch(`/destinations${toQuery({ ...filters, limit: 10, mine: user.role === 'partner' })}`);
  const { busy, run } = useAction();

  const remove = (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    run(async () => {
      await api.delete(`/destinations/${item._id}`);
      if (request.data.destinations.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, 'Destination deleted');
  };

  return (
    <>
      <PageHeader title={user.role === 'admin' ? 'Destinations' : 'My destinations'}>
        <Link className="btn btn-primary" to="/manage/destinations/new">Add destination</Link>
      </PageHeader>
      <input className="form-control mb-3" style={{ maxWidth: 360 }} placeholder="Search destinations" aria-label="Search" value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
      <AsyncContent request={request}>
        {(data) => data.destinations.length ? (
          <>
            <div className="card table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>Name</th><th>Country</th><th>Category</th><th>Best time</th><th /></tr></thead>
                <tbody>
                  {data.destinations.map((item) => (
                    <tr key={item._id}>
                      <td><Link to={`/destinations/${item._id}`}>{item.name}</Link></td>
                      <td>{item.country}</td>
                      <td>{item.category}</td>
                      <td>{item.bestSeason}</td>
                      <td className="text-nowrap">
                        <Link className="btn btn-sm btn-outline-primary me-2" to={`/manage/destinations/${item._id}/edit`}>Edit</Link>
                        <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(item)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
          </>
        ) : <EmptyState message="No destinations found" />}
      </AsyncContent>
    </>
  );
}
