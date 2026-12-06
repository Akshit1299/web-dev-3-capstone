# Database models

| Collection | Main fields | References |
| --- | --- | --- |
| User | name, email (unique), passwordHash, role, phone, city, bio, photo, preferences, savedTravellers, active, tokenVersion | savedDestinations to Destination |
| Destination | name (unique), country, description, images, category, bestSeason | createdBy to User |
| Package | title, type, description, inclusions, images, price, durationDays, capacity, availableFrom, availableTo, status, ratingAverage, ratingCount | providerId to User, destinationId to Destination |
| Trip | title, startDate, endDate, travellers, notes | userId to User, destinationId to Destination |
| ItineraryItem | dayNumber, title, location, time, notes, order | tripId to Trip |
| Booking | startDate, endDate, travellers, total, status, paymentStatus, paymentMethod, paymentRef, bookingRef (unique), requestNote, responseNote | userId, providerId to User, packageId to Package, tripId to Trip |
| Review | rating, comment (one per user and package) | userId to User, packageId to Package |

## Relationship diagram

```mermaid
erDiagram
  USER ||--o{ DESTINATION : adds
  USER ||--o{ PACKAGE : provides
  USER ||--o{ TRIP : plans
  USER ||--o{ BOOKING : makes
  USER ||--o{ REVIEW : writes
  DESTINATION ||--o{ PACKAGE : has
  DESTINATION ||--o{ TRIP : visited_in
  TRIP ||--o{ ITINERARYITEM : contains
  TRIP |o--o{ BOOKING : linked_to
  PACKAGE ||--o{ BOOKING : booked_as
  PACKAGE ||--o{ REVIEW : receives
```
