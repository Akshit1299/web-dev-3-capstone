import { formatDate } from '../services/format.js';

export default function ItineraryDay({ day, date, items, busy, onMove, onEdit, onRemove }) {
  return (
    <div className="card mb-3">
      <div className="card-header"><strong>Day {day}</strong> <span className="text-muted small">{formatDate(date)}</span></div>
      <ul className="list-group list-group-flush">
        {items.length === 0 && <li className="list-group-item text-muted small">Nothing planned yet</li>}
        {items.map((item, index) => (
          <li className="list-group-item d-flex flex-wrap justify-content-between gap-2" key={item._id}>
            <div>
              <div>{item.time && <span className="badge text-bg-light me-2">{item.time}</span>}{item.title}</div>
              {item.location && <div className="small text-muted">{item.location}</div>}
              {item.notes && <div className="small">{item.notes}</div>}
            </div>
            <div className="btn-group btn-group-sm align-self-start">
              <button className="btn btn-outline-secondary" aria-label="Move up" disabled={busy || index === 0} onClick={() => onMove(items, index, -1)}>↑</button>
              <button className="btn btn-outline-secondary" aria-label="Move down" disabled={busy || index === items.length - 1} onClick={() => onMove(items, index, 1)}>↓</button>
              <button className="btn btn-outline-primary" onClick={() => onEdit(item)}>Edit</button>
              <button className="btn btn-outline-danger" disabled={busy} onClick={() => onRemove(item)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
