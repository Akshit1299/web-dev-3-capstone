import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import DestinationTile from '../../components/DestinationTile.jsx';
import PackageCard from '../../components/PackageCard.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { CATEGORIES, commons } from '../../services/format.js';

const steps = [
  ['◎', 'Plan the days', 'Create a trip, add activities day by day and reorder them as plans change.'],
  ['✓', 'Book with partners', 'Choose a tour, hotel or activity, check seats for your dates and send a booking request.'],
  ['★', 'Travel and review', 'Follow your booking status, keep the itinerary handy and review the trip afterwards.'],
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();
  const destinations = useFetch('/destinations?limit=5');
  const packages = useFetch('/packages?limit=3&sort=rating');

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (search.trim()) query.set('search', search.trim());
    if (category) query.set('category', category);
    navigate(`/destinations?${query.toString()}`);
  };

  const heroImage = commons('Mountains, Manali, Himachal Pradesh.jpg', 2000);

  return (
    <>
      <section className="hero" style={{ backgroundImage: `url("${heroImage}")` }}>
        <div className="container">
          <h1>Your next trip, planned day by day</h1>
          <p className="lead mt-3">Pick a destination, build an itinerary and book tours, hotels and activities from local travel partners.</p>
          <form className="search-bar" onSubmit={handleSearch}>
            <input className="form-control" placeholder="Where do you want to go?" aria-label="Search destinations" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="form-select" aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Any kind of trip</option>
              {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
            </select>
            <button className="btn btn-accent px-4">Search</button>
          </form>
          <div className="chip-row">
            {['Beach', 'Mountain', 'Heritage', 'Wildlife'].map((item) => (
              <Link className="chip" key={item} to={`/destinations?category=${item}`}>{item}</Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <div className="section-head">
            <div>
              <h2>Explore destinations</h2>
              <p>Beaches, mountains, forts and wildlife, with the best time to visit for each.</p>
            </div>
            <Link to="/destinations">See all</Link>
          </div>
          <AsyncContent request={destinations}>
            {(data) => data.destinations.length ? (
              <div className="mosaic">
                {data.destinations.map((item) => <DestinationTile key={item._id} destination={item} />)}
              </div>
            ) : <EmptyState message="No destinations have been added yet" />}
          </AsyncContent>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>Top rated packages</h2>
              <p>Tours, stays and activities travellers have enjoyed.</p>
            </div>
            <Link to="/packages">See all</Link>
          </div>
          <AsyncContent request={packages}>
            {(data) => data.packages.length ? (
              <div className="row g-4">
                {data.packages.map((item) => (
                  <div className="col-md-6 col-lg-4" key={item._id}><PackageCard pack={item} /></div>
                ))}
              </div>
            ) : <EmptyState message="No packages are available yet" />}
          </AsyncContent>
        </section>

        <section className="section">
          <div className="section-head">
            <div><h2>How TripNest works</h2></div>
          </div>
          <div className="steps">
            {steps.map(([icon, title, text]) => (
              <div className="step" key={title}>
                <div className="step-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="partner-banner">
            <div>
              <h2>Run tours, a hotel or activities?</h2>
              <p>Create a partner account, list your packages with prices and seats, and confirm bookings from your own dashboard.</p>
            </div>
            <Link className="btn btn-accent btn-lg" to="/register">List your packages</Link>
          </div>
        </section>
      </div>
    </>
  );
}
