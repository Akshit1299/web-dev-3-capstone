# API endpoints

Base URL: `http://localhost:5000/api`. Private routes need the header `Authorization: Bearer <token>`.

Errors are returned as `{ "message": "..." }` with status 400, 401, 403, 404, 409 or 500.

## Auth

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | /api/auth/register | Public | Create traveller or partner account |
| POST | /api/auth/login | Public | Log in and receive a token |
| GET | /api/auth/me | Logged in | Current user |
| POST | /api/auth/logout | Logged in | Invalidate tokens |
| PUT | /api/auth/change-password | Logged in | Change password |
| POST | /api/auth/forgot-password | Public | Create reset link |
| POST | /api/auth/reset-password/:token | Public | Set new password |

## Profile

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| PUT | /api/profile | Logged in | Update profile |
| POST | /api/profile/travellers | Traveller | Add saved traveller |
| DELETE | /api/profile/travellers/:travellerId | Traveller | Remove saved traveller |
| GET | /api/profile/saved | Traveller | Saved destinations |
| POST | /api/profile/saved/:destinationId | Traveller | Save destination |
| DELETE | /api/profile/saved/:destinationId | Traveller | Remove saved destination |

## Destinations

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/destinations?search=&category=&page=1 | Public | List and search |
| GET | /api/destinations/:id | Public | Details with packages |
| POST | /api/destinations | Admin, Partner | Create |
| PUT | /api/destinations/:id | Admin, owning Partner | Update |
| DELETE | /api/destinations/:id | Admin, owning Partner | Delete if unused |

## Packages

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/packages?type=&destination=&minPrice=&maxPrice=&sort= | Public | List active packages |
| GET | /api/packages/manage | Admin, Partner | Own packages (all for admin) |
| GET | /api/packages/:id | Public | Details with reviews |
| GET | /api/packages/:id/availability?startDate=2027-01-10 | Public | Seats left |
| POST | /api/packages | Admin, Partner | Create |
| PUT | /api/packages/:id | Admin, owning Partner | Update |
| DELETE | /api/packages/:id | Admin, owning Partner | Delete if never booked |

## Trips

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/trips | Traveller | Own trips |
| POST | /api/trips | Traveller | Create trip |
| GET | /api/trips/:id | Traveller (owner) | Trip with itinerary |
| PUT | /api/trips/:id | Traveller (owner) | Update trip |
| DELETE | /api/trips/:id | Traveller (owner) | Delete trip |
| POST | /api/trips/:id/items | Traveller (owner) | Add activity |
| PUT | /api/trips/:id/items/:itemId | Traveller (owner) | Edit activity |
| DELETE | /api/trips/:id/items/:itemId | Traveller (owner) | Delete activity |
| PUT | /api/trips/:id/reorder | Traveller (owner) | Reorder a day |

## Bookings

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/bookings?status=&search= | Logged in | Own, received or all bookings by role |
| POST | /api/bookings | Traveller | Request booking |
| GET | /api/bookings/:id | Owner, Provider, Admin | Booking details |
| POST | /api/bookings/:id/pay | Traveller (owner) | Mock payment |
| PATCH | /api/bookings/:id/cancel | Traveller (owner) | Cancel |
| PATCH | /api/bookings/:id/status | Admin, owning Partner | Confirm, reject or complete |

## Reviews

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/reviews | Logged in | Reviews by role |
| POST | /api/reviews | Traveller | Review a completed booking |
| PUT | /api/reviews/:id | Traveller (owner) | Edit review |
| DELETE | /api/reviews/:id | Owner, Admin | Delete review |

## Dashboards and admin

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | /api/dashboard/traveller | Traveller | Traveller summary |
| GET | /api/dashboard/partner | Partner | Partner summary |
| GET | /api/dashboard/admin | Admin | Reports |
| GET | /api/admin/users?search=&role= | Admin | List users |
| PATCH | /api/admin/users/:id | Admin | Change role or deactivate |
