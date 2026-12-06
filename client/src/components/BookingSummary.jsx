import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { formatDate, money } from '../services/format.js';

export default function BookingSummary({ booking, isTraveller }) {
  const rows = [
    ['Status', <StatusBadge value={booking.status} />],
    ['Payment (test)', <><StatusBadge value={booking.paymentStatus} /> <span className="small text-muted">{booking.paymentRef}</span></>],
    ['Package', <Link to={`/packages/${booking.packageId?._id}`}>{booking.packageId?.title}</Link>],
    ['Dates', `${formatDate(booking.startDate)} to ${formatDate(booking.endDate)}`],
    ['Travellers', booking.travellers.map((person) => `${person.name} (${person.age})`).join(', ')],
    ['Total', money(booking.total)],
    ['Provider', booking.providerId?.name],
    !isTraveller && ['Booked by', `${booking.userId?.name} (${booking.userId?.email})`],
    isTraveller && booking.tripId && ['Trip', <Link to={`/trips/${booking.tripId._id}`}>{booking.tripId.title}</Link>],
    booking.requestNote && ['Request', booking.requestNote],
    booking.responseNote && ['Provider note', booking.responseNote],
  ].filter(Boolean);

  return (
    <div className="card p-3">
      <dl className="mb-0">
        {rows.map(([label, value]) => (
          <div className="row mx-0 px-0" key={label}>
            <dt className="col-sm-4">{label}</dt>
            <dd className="col-sm-8">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
