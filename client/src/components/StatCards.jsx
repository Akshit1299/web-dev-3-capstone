export default function StatCards({ items }) {
  return (
    <div className="row g-3 mb-4">
      {items.map(([label, value]) => (
        <div className="col-6 col-lg" key={label}>
          <div className="card p-3 h-100">
            <div className="stat-value">{value}</div>
            <div className="text-muted small">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
