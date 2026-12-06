import useFetch from '../../hooks/useFetch.js';
import useFilters from '../../hooks/useFilters.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Pagination from '../../components/Pagination.jsx';
import UserRow from '../../components/UserRow.jsx';
import { api, toQuery } from '../../services/api.js';
import { ROLES } from '../../services/format.js';

export default function ManageUsers() {
  const { user: me } = useAuth();
  const [filters, setFilter] = useFilters({ search: '', role: '' });
  const request = useFetch(`/admin/users${toQuery(filters)}`);
  const { busy, run } = useAction();

  const update = (user, changes, question) => {
    if (!window.confirm(question)) return;
    run(async () => {
      await api.patch(`/admin/users/${user._id}`, changes);
      await request.reload();
    }, 'User updated');
  };

  return (
    <>
      <PageHeader title="Users" />
      <div className="row g-2 mb-3">
        <div className="col-sm-6 col-lg-4">
          <input className="form-control" placeholder="Search by name or email" aria-label="Search" value={filters.search} onChange={(e) => setFilter({ search: e.target.value })} />
        </div>
        <div className="col-sm-4 col-lg-3">
          <select className="form-select text-capitalize" aria-label="Role" value={filters.role} onChange={(e) => setFilter({ role: e.target.value })}>
            <option value="">All roles</option>
            {ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
          </select>
        </div>
      </div>
      <AsyncContent request={request}>
        {(data) => data.users.length ? (
          <>
            <div className="card table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr></thead>
                <tbody>
                  {data.users.map((user) => (
                    <UserRow key={user._id} user={user} isSelf={user._id === me._id} busy={busy} onUpdate={update} />
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter({ page })} />
          </>
        ) : <EmptyState message="No users found" />}
      </AsyncContent>
    </>
  );
}
