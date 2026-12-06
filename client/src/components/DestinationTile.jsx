import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';
import { imageOf } from '../services/format.js';

export default function DestinationTile({ destination }) {
  return (
    <Link className="tile" to={`/destinations/${destination._id}`}>
      <SmartImage src={imageOf(destination)} alt={destination.name} />
      <span className="tile-tag">{destination.category}</span>
      <div className="tile-text">
        <h3>{destination.name}</h3>
        <span>{destination.country}, best in {destination.bestSeason}</span>
      </div>
    </Link>
  );
}
