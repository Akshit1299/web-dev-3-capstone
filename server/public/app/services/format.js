const money = (value) => `\u20B9${Number(value || 0).toLocaleString("en-IN")}`;
const formatDate = (value) => value ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "";
const toInputDate = (value) => value ? String(value).slice(0, 10) : "";
function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
const PLACEHOLDER = "/images/placeholder.svg";
const imageOf = (item) => item?.images?.[0] || PLACEHOLDER;
const CATEGORIES = ["Beach", "Mountain", "Heritage", "Wildlife", "City", "Adventure", "Spiritual"];
const PACKAGE_TYPES = ["tour", "hotel", "activity"];
const BOOKING_STATUS = ["pending", "confirmed", "rejected", "cancelled", "completed"];
const homeFor = (role) => ({ admin: "/admin", partner: "/partner" })[role] || "/dashboard";
const ROLES = ["traveller", "partner", "admin"];
const commons = (file, width = 1400) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
export {
  BOOKING_STATUS,
  CATEGORIES,
  PACKAGE_TYPES,
  PLACEHOLDER,
  ROLES,
  commons,
  formatDate,
  homeFor,
  imageOf,
  localDate,
  money,
  toInputDate
};
