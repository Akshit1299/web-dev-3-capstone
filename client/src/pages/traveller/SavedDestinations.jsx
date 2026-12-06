import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import DestinationCard from '../../components/DestinationCard.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { api } from '../../services/api.js';

export default function SavedDestinations() {
  const request = useFetch('/profile/saved');
  const { setUser } = useAuth();
  const { busy, run } = useAction();

  const remove = (id) =>
    run(async () => {
      const data = await api.delete(`/profile/saved/${id}`);
      setUser(data.user);
      await request.reload();
    }, 'Removed from saved places');

  return (
    <>
      <PageHeader title="Saved places" />
      <AsyncContent request={request}>
        {({ destinations }) => destinations.length ? (
          <div className="row g-3">
            {destinations.map((item) => (
              <div className="col-md-6 col-xl-4" key={item._id}>
                <DestinationCard destination={item}>
                  <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => remove(item._id)}>Remove</button>
                </DestinationCard>
              </div>
            ))}
          </div>
        ) : <EmptyState message="You have not saved any destinations"><Link className="btn btn-primary" to="/destinations">Explore destinations</Link></EmptyState>}
      </AsyncContent>
    </>
  );
}
