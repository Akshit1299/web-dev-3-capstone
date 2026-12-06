import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import { useAuth } from '../../context/AuthContext.jsx';
import AsyncContent from '../../components/AsyncContent.jsx';
import Gallery from '../../components/Gallery.jsx';
import Stars from '../../components/Stars.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { formatDate, money } from '../../services/format.js';

export default function PackageDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const request = useFetch(`/packages/${id}`);

  return (
    <div className="container py-4">
      <AsyncContent request={request}>
        {({ package: pack, reviews }) => (
          <div className="row g-4">
            <div className="col-lg-8">
              <Gallery images={pack.images} alt={pack.title} />
              <h1 className="h3 mb-1">{pack.title}</h1>
              <p className="text-muted mb-1">
                <Link to={`/destinations/${pack.destinationId?._id}`}>{pack.destinationId?.name}</Link>, {pack.destinationId?.country} &middot; by {pack.providerId?.name}
              </p>
              <Stars value={pack.ratingAverage} count={pack.ratingCount} />
              <p className="mt-3">{pack.description}</p>
              <h2 className="h5">Inclusions</h2>
              {pack.inclusions.length ? <ul>{pack.inclusions.map((item, i) => <li key={i}>{item}</li>)}</ul> : <p className="text-muted">Not specified</p>}

              <h2 className="h5 mt-4">Reviews</h2>
              {reviews.length === 0 && <p className="text-muted">No reviews yet</p>}
              {reviews.map((review) => (
                <div className="card p-3 mb-2" key={review._id}>
                  <div className="d-flex justify-content-between">
                    <strong>{review.userId?.name}</strong>
                    <Stars value={review.rating} />
                  </div>
                  <p className="mb-0">{review.comment}</p>
                </div>
              ))}
            </div>
            <div className="col-lg-4">
              <div className="card p-3">
                <div className="h4 mb-0">{money(pack.price)}</div>
                <div className="text-muted small mb-3">per person</div>
                <dl className="row small mb-3 fact-list">
                  <dt className="col-5">Type</dt><dd className="col-7 text-capitalize">{pack.type}</dd>
                  <dt className="col-5">Duration</dt><dd className="col-7">{pack.durationDays} day(s)</dd>
                  <dt className="col-5">Capacity</dt><dd className="col-7">{pack.capacity} people</dd>
                  <dt className="col-5">Available</dt><dd className="col-7">{formatDate(pack.availableFrom)} to {formatDate(pack.availableTo)}</dd>
                </dl>
                {pack.status !== 'active' && <div className="mb-2"><StatusBadge value={pack.status} /></div>}
                {pack.status === 'active' && user?.role === 'traveller' && <Link className="btn btn-primary" to={`/book/${pack._id}`}>Book now</Link>}
                {!user && <Link className="btn btn-primary" to="/login" state={{ from: `/book/${pack._id}` }}>Log in to book</Link>}
                {user && user.role !== 'traveller' && <p className="small text-muted mb-0">Only traveller accounts can book.</p>}
              </div>
            </div>
          </div>
        )}
      </AsyncContent>
    </div>
  );
}
