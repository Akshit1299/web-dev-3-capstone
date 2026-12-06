export default function Stars({ value, count }) {
  const filled = Math.round(value || 0);
  if (count === 0) return <span className="text-muted small">No reviews yet</span>;
  return (
    <span>
      <span className="stars">{'★'.repeat(filled)}{'☆'.repeat(5 - filled)}</span>
      {count !== undefined && <span className="text-muted small ms-1">{value} ({count})</span>}
    </span>
  );
}
