const colors = {
  pending: 'warning',
  confirmed: 'primary',
  completed: 'success',
  rejected: 'danger',
  cancelled: 'secondary',
  paid: 'success',
  unpaid: 'warning',
  failed: 'danger',
  refunded: 'info',
  active: 'success',
  inactive: 'secondary',
};

export default function StatusBadge({ value }) {
  return <span className={`badge text-bg-${colors[value] || 'secondary'} text-capitalize`}>{value}</span>;
}
