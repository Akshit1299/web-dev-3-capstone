import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <h4>TripNest</h4>
            <p className="mb-0">Discover destinations, plan day-wise itineraries and book tours, hotels and activities from local travel partners.</p>
          </div>
          <div className="col-6 col-md-3">
            <h4>Explore</h4>
            <Link to="/destinations">Destinations</Link>
            <Link to="/packages">Packages</Link>
            <Link to="/trips/new">Trip planner</Link>
          </div>
          <div className="col-6 col-md-4">
            <h4>Account</h4>
            <Link to="/login">Log in</Link>
            <Link to="/register">Create an account</Link>
            <Link to="/register">List your packages</Link>
          </div>
        </div>
        <div className="footer-note">Student capstone project. All payments are simulated and no card details are collected. Destination photos from Wikimedia Commons.</div>
      </div>
    </footer>
  );
}
