const ApiError = require('./ApiError');

const DAY = 24 * 60 * 60 * 1000;

function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pick(source, fields) {
  const result = {};
  fields.forEach((field) => {
    if (source[field] !== undefined) result[field] = source[field];
  });
  return result;
}

function getPagination(query, defaultLimit = 9) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

function pageInfo(total, page, limit) {
  return { total, page, pages: Math.max(Math.ceil(total / limit), 1) };
}

function today() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

function parseDate(value, label) {
  const text = String(value || '').slice(0, 10);
  const date = new Date(`${text}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) {
    throw new ApiError(400, `Enter a valid ${label}`);
  }
  return date;
}

function addDays(date, days) {
  return new Date(date.getTime() + days * DAY);
}

function daysBetween(start, end) {
  return Math.round((end - start) / DAY) + 1;
}

function cleanList(value) {
  const list = Array.isArray(value) ? value : String(value || '').split('\n');
  return list.map((item) => String(item).trim()).filter(Boolean);
}

function cleanTravellers(value) {
  if (!Array.isArray(value) || value.length === 0) {
    throw new ApiError(400, 'Add at least one traveller');
  }
  if (value.length > 20) {
    throw new ApiError(400, 'A maximum of 20 travellers is allowed');
  }
  return value.map((person) => {
    const name = String((person && person.name) || '').trim();
    const age = Number(person && person.age);
    if (name.length < 2) throw new ApiError(400, 'Each traveller needs a name');
    if (!Number.isInteger(age) || age < 0 || age > 120) {
      throw new ApiError(400, `Enter a valid age for ${name}`);
    }
    return { name, age };
  });
}

function isOwner(ownerId, user) {
  const id = ownerId && ownerId._id ? ownerId._id : ownerId;
  return String(id) === String(user._id);
}

module.exports = {
  escapeRegex,
  pick,
  getPagination,
  pageInfo,
  today,
  parseDate,
  addDays,
  daysBetween,
  cleanList,
  cleanTravellers,
  isOwner,
};
