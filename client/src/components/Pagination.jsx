export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
      <button className="btn btn-sm btn-outline-primary" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
      <span className="small">Page {page} of {pages}</span>
      <button className="btn btn-sm btn-outline-primary" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  );
}
