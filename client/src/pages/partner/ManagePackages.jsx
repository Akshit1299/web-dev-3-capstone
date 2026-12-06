import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Pagination from '../../components/Pagination.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { api, toQuery } from '../../services/api.js';
import { money } from '../../services/format.js';

export default function ManagePackages() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ search: '' });
  const request = useFetch(`/packages/manage${toQuery(filters)}`);
  const { busy, run } = useAction();

  const remove = (pack) => {
    if (!window.confirm(`Delete "${pack.title}"?`)) return;
    run(async () => {
      await api.delete(`/packages/${pack._id}`);
      if (request.data.packages.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, 'Package deleted');
  };

  return (
    <>
      <PageHeader title="Packages and services">
        <Link className="btn btn-primary" to="/manage/packages/new">Add package</Link>
      </PageHeader>
      <input className="form-control mb-3" style={{ maxWidth: 360 }} placeholder="Search by title" aria-label="Search" value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
      <AsyncContent request={request}>
        {(data) => data.packages.length ? (
          <>
            <div className="card table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr><th>Title</th><th>Destination</th>{user.role === 'admin' && <th>Provider</th>}<th>Price</th><th>Capacity</th><th>Status</th><th /></tr>
                </thead>
                <tbody>
                  {data.packages.map((pack) => (
                    <tr key={pack._id}>
                      <td><Link to={`/packages/${pack._id}`}>{pack.title}</Link></td>
                      <td>{pack.destinationId?.name}</td>
                      {user.role === 'admin' && <td>{pack.providerId?.name}</td>}
                      <td>{money(pack.price)}</td>
                      <td>{pack.capacity}</td>
                      <td><StatusBadge value={pack.status} /></td>
                      <td className="text-nowrap">
                        <Link className="btn btn-sm btn-outline-primary me-2" to={`/manage/packages/${pack._id}/edit`}>Edit</Link>
                        <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(pack)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
          </>
        ) : <EmptyState message="No packages found" />}
      </AsyncContent>
    </>
  );
}
