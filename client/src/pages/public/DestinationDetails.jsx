import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useAction from '../../hooks/useAction.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import Gallery from '../../components/Gallery.jsx';
import PackageCard from '../../components/PackageCard.jsx';
import SmartImage from '../../components/SmartImage.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { api } from '../../services/api.js';
import { imageOf } from '../../services/format.js';

export default function DestinationDetails() {
  const { id } = useParams();
  const request = useFetch(`/destinations/${id}`);
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const saved = user?.savedDestinations?.includes(id);

  const toggleSave = () =>
    run(async () => {
      const data = saved ? await api.delete(`/profile/saved/${id}`) : await api.post(`/profile/saved/${id}`);
      setUser(data.user);
    }, saved ? 'Removed from saved places' : 'Destination saved');

  return (
    <AsyncContent request={request}>
      {({ destination, packages }) => (
        <>
          <div className="detail-hero">
            <SmartImage src={imageOf(destination)} alt={destination.name} />
            <div className="container">
              <h1>{destination.name}</h1>
              <p className="mb-0">{destination.country}, {destination.category}</p>
            </div>
          </div>
          <div className="container py-4">
            <div className="row g-4">
              <div className="col-lg-8">
                <h2 className="h4">About {destination.name}</h2>
                <p>{destination.description}</p>
                {destination.images.length > 1 && <Gallery images={destination.images} alt={destination.name} />}
              </div>
              <div className="col-lg-4">
                <div className="card p-3">
                  <dl className="fact-list mb-3">
                    <dt>Best time to visit</dt>
                    <dd>{destination.bestSeason}</dd>
                    <dt>Category</dt>
                    <dd className="mb-0">{destination.category}</dd>
                  </dl>
                  <div className="d-flex flex-wrap gap-2">
                    {user?.role === 'traveller' && (
                      <>
                        <Link className="btn btn-primary" to={`/trips/new?destination=${destination._id}`}>Plan a trip</Link>
                        <button className="btn btn-outline-primary" disabled={busy} onClick={toggleSave}>{saved ? 'Unsave' : 'Save'}</button>
                      </>
                    )}
                    {!user && <Link className="btn btn-primary" to="/login">Log in to plan a trip</Link>}
                  </div>
                </div>
              </div>
            </div>

            <h2 className="h4 mt-5 mb-3">Packages and services here</h2>
            {packages.length ? (
              <div className="row g-4">
                {packages.map((pack) => <div className="col-sm-6 col-lg-4" key={pack._id}><PackageCard pack={pack} /></div>)}
              </div>
            ) : <EmptyState message="No packages are listed for this destination yet" />}
          </div>
        </>
      )}
    </AsyncContent>
  );
}
