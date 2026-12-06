import { BOOKING_STATUS } from '../services/format.js';

export default function StatusSummary({ counts }) {
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  return (
    <div className="card p-3 mb-4">
      <h3 className="h6">Bookings by status</h3>
      {BOOKING_STATUS.map((status) => (
        <div className="d-flex align-items-center gap-2 mb-2" key={status}>
          <span className="small text-capitalize" style={{ width: 90 }}>{status}</span>
          <div className="progress flex-grow-1" role="progressbar" aria-label={status} aria-valuenow={counts[status]} aria-valuemin="0" aria-valuemax={total}>
            <div className="progress-bar" style={{ width: `${total ? (counts[status] / total) * 100 : 0}%`, background: 'var(--brand)' }} />
          </div>
          <span className="small" style={{ width: 28 }}>{counts[status]}</span>
        </div>
      ))}
    </div>
  );
}
