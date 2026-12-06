export const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';

export const toInputDate = (value) => (value ? String(value).slice(0, 10) : '');

export function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const pad = (number) => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const PLACEHOLDER = '/images/placeholder.svg';

export const imageOf = (item) => item?.images?.[0] || PLACEHOLDER;

export const CATEGORIES = ['Beach', 'Mountain', 'Heritage', 'Wildlife', 'City', 'Adventure', 'Spiritual'];

export const PACKAGE_TYPES = ['tour', 'hotel', 'activity'];

export const BOOKING_STATUS = ['pending', 'confirmed', 'rejected', 'cancelled', 'completed'];

export const homeFor = (role) => ({ admin: '/admin', partner: '/partner' }[role] || '/dashboard');

export const ROLES = ['traveller', 'partner', 'admin'];

export const commons = (file, width = 1400) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
