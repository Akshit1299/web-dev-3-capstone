import { useState } from 'react';
import { localDate, toInputDate } from '../services/format.js';

export default function ManageBooking({ booking, isAdmin, busy, onChange }) {
  const [note, setNote] = useState('');
  const paid = booking.paymentStatus === 'paid';
  const canComplete = isAdmin || toInputDate(booking.endDate) <= localDate();

  return (
    <div className="card p-3">
      <h3 className="h6">Manage booking</h3>
      {!paid && <p className="small text-muted">Waiting for the traveller's test payment before it can be confirmed.</p>}
      <textarea className="form-control mb-2" rows="2" maxLength={500} placeholder="Note to traveller (optional)" aria-label="Note"
        value={note} onChange={(e) => setNote(e.target.value)} />
      <div className="d-flex flex-wrap gap-2">
        {booking.status === 'pending' && (
          <>
            <button className="btn btn-primary" disabled={busy || !paid} onClick={() => onChange('confirmed', note)}>Confirm</button>
            <button className="btn btn-outline-danger" disabled={busy} onClick={() => onChange('rejected', note)}>Reject</button>
          </>
        )}
        {booking.status === 'confirmed' && (
          <button className="btn btn-success" disabled={busy || !paid || !canComplete} onClick={() => onChange('completed', note)}>Mark completed</button>
        )}
        {isAdmin && <button className="btn btn-outline-secondary" disabled={busy} onClick={() => onChange('cancelled', note)}>Cancel booking</button>}
      </div>
      {booking.status === 'confirmed' && !canComplete && <p className="small text-muted mt-2 mb-0">Can be completed after the trip ends.</p>}
    </div>
  );
}
