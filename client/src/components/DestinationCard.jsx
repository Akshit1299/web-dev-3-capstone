import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';
import { imageOf } from '../services/format.js';

export default function DestinationCard({ destination, children }) {
  const { description } = destination;

  return (
    <div className="card media-card">
      <Link className="media" to={`/destinations/${destination._id}`}>
        <SmartImage src={imageOf(destination)} alt={destination.name} />
        <span className="badge-corner">{destination.category}</span>
      </Link>
      <div className="body">
        <h3 className="h5 mb-1">{destination.name}</h3>
        <p className="text-muted small mb-2">{destination.country}, best time {destination.bestSeason}</p>
        <p className="small flex-grow-1">{description.length > 110 ? `${description.slice(0, 110)}...` : description}</p>
        <div className="d-flex gap-2">
          <Link className="btn btn-sm btn-primary" to={`/destinations/${destination._id}`}>View details</Link>
          {children}
        </div>
      </div>
    </div>
  );
}
