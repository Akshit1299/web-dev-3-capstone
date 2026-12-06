import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { formatDate, money } from '../services/format.js';

export default function BookingTable({ bookings, showTraveller }) {
  return (
    <div className="card table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Package</th>
            {showTraveller && <th>Traveller</th>}
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th>Payment</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td className="text-nowrap">{booking.bookingRef}</td>
              <td>{booking.packageId?.title || 'Removed package'}</td>
              {showTraveller && <td>{booking.userId?.name}</td>}
              <td className="text-nowrap">{formatDate(booking.startDate)}</td>
              <td>{money(booking.total)}</td>
              <td><StatusBadge value={booking.status} /></td>
              <td><StatusBadge value={booking.paymentStatus} /></td>
              <td><Link className="btn btn-sm btn-outline-primary" to={`/bookings/${booking._id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
