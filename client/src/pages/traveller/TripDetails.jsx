import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useAction from '../../hooks/useAction.js';
import AsyncContent from '../../components/AsyncContent.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import ItineraryForm from '../../components/ItineraryForm.jsx';
import ItineraryDay from '../../components/ItineraryDay.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { api } from '../../services/api.js';
import { formatDate } from '../../services/format.js';

const DAY = 24 * 60 * 60 * 1000;

export default function TripDetails() {
  const { id } = useParams();
  const request = useFetch(`/trips/${id}`);
  const { busy, run } = useAction();
  const [editing, setEditing] = useState(null);

  const save = (values) =>
    run(async () => {
      if (editing) await api.put(`/trips/${id}/items/${editing._id}`, values);
      else await api.post(`/trips/${id}/items`, values);
      setEditing(null);
      await request.reload();
    }, editing ? 'Activity updated' : 'Activity added');

  const remove = (item) => {
    if (!window.confirm(`Remove "${item.title}" from the itinerary?`)) return;
    run(async () => {
      await api.delete(`/trips/${id}/items/${item._id}`);
      if (editing?._id === item._id) setEditing(null);
      await request.reload();
    }, 'Activity removed');
  };

  const move = (dayItems, index, step) => {
    const ids = dayItems.map((item) => item._id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    run(async () => {
      await api.put(`/trips/${id}/reorder`, { dayNumber: dayItems[index].dayNumber, itemIds: ids });
      await request.reload();
    });
  };

  return (
    <AsyncContent request={request}>
      {({ trip, items, bookings }) => {
        const days = Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / DAY) + 1;
        return (
          <>
            <PageHeader title={trip.title}>
              <Link className="btn btn-outline-primary" to={`/trips/${id}/edit`}>Edit trip</Link>
              <Link className="btn btn-primary" to={`/packages?destination=${trip.destinationId?._id}`}>Find packages</Link>
            </PageHeader>
            <p className="text-muted mb-1">{trip.destinationId?.name} &middot; {formatDate(trip.startDate)} to {formatDate(trip.endDate)}</p>
            <p className="small">Travellers: {trip.travellers.map((person) => `${person.name} (${person.age})`).join(', ')}</p>
            {trip.notes && <div className="alert alert-light border">{trip.notes}</div>}

            {bookings.length > 0 && (
              <div className="card p-3 mb-3">
                <h3 className="h6">Linked bookings</h3>
                {bookings.map((booking) => (
                  <div key={booking._id} className="d-flex justify-content-between mb-1">
                    <Link to={`/bookings/${booking._id}`}>{booking.packageId?.title} ({booking.bookingRef})</Link>
                    <StatusBadge value={booking.status} />
                  </div>
                ))}
              </div>
            )}

            <div className="row g-4">
              <div className="col-lg-7">
                {Array.from({ length: days }, (_, i) => (
                  <ItineraryDay
                    key={i}
                    day={i + 1}
                    date={new Date(new Date(trip.startDate).getTime() + i * DAY)}
                    items={items.filter((item) => item.dayNumber === i + 1)}
                    busy={busy}
                    onMove={move}
                    onEdit={setEditing}
                    onRemove={remove}
                  />
                ))}
              </div>
              <div className="col-lg-5">
                <ItineraryForm key={editing?._id || 'new'} days={days} item={editing} busy={busy} onSave={save} onCancel={() => setEditing(null)} />
              </div>
            </div>
          </>
        );
      }}
    </AsyncContent>
  );
}
