import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';
import Stars from './Stars.jsx';
import { imageOf, money } from '../services/format.js';

export default function PackageCard({ pack }) {
  return (
    <div className="card media-card">
      <Link className="media" to={`/packages/${pack._id}`}>
        <SmartImage src={imageOf(pack)} alt={pack.title} />
        <span className="badge-corner">{pack.type}</span>
      </Link>
      <div className="body">
        <h3 className="h5 mb-1">{pack.title}</h3>
        <p className="text-muted small mb-1">
          {pack.destinationId?.name && `${pack.destinationId.name}, `}
          {pack.durationDays} {pack.durationDays === 1 ? 'day' : 'days'}
        </p>
        <div className="mb-3 flex-grow-1"><Stars value={pack.ratingAverage} count={pack.ratingCount} /></div>
        <div className="d-flex justify-content-between align-items-center">
          <div><span className="price">{money(pack.price)}</span> <span className="small text-muted">per person</span></div>
          <Link className="btn btn-sm btn-primary" to={`/packages/${pack._id}`}>View</Link>
        </div>
      </div>
    </div>
  );
}
