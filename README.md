# Assignment 1 - Events API

## Student information

- Name: Adilzhan Tolegen
- Group: SE-2538
- Last digit of Student ID: 5
- Variant: 5 - Events

## Requirements

- Node.js 22 or newer
- npm
- Postman

## Installation

```bash
npm install
```

## Run

```bash
npm start
```

Development mode:

```bash
npm run dev
```

The server uses port 3000 by default. Set the `PORT` environment variable to use another port.

## Endpoints

| Method | URL | Description |
|---|---|---|
| GET | `/` | Get API information |
| GET | `/api/events` | Get all events |
| GET | `/api/events?city=Astana` | Filter events by city |
| GET | `/api/events/:id` | Get one event |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Replace an event |
| PATCH | `/api/events/:id` | Update selected event fields |
| DELETE | `/api/events/:id` | Delete an event |


## Example responses

Successful event creation (201 Created):

```json
{
  "id": "generated-uuid",
  "title": "Tech Meetup",
  "city": "Astana",
  "date": "2027-07-10",
  "capacity": 50,
  "createdAt": "2026-12-20T10:00:00.000Z",
  "updatedAt": "2026-12-20T10:00:00.000Z"
}
```

Common HTTP status codes:

| Status | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Event created successfully |
| 400 | Invalid request data |
| 404 | Event or route not found |
| 405 | HTTP method not allowed |
| 500 | Internal server error |


## Curl examples

Get API information:

```bash
curl http://localhost:3000/
```

Get all events:

```bash
curl http://localhost:3000/api/events
```

Filter by city:

```bash
curl "http://localhost:3000/api/events?city=Astana"
```

Get one event:

```bash
curl http://localhost:3000/api/events/event-001
```

Create an event:

```bash
curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"Tech Meetup","city":"Astana","date":"2027-07-10","capacity":50}'
```

Replace an event:

```bash
curl -X PUT http://localhost:3000/api/events/event-001 -H "Content-Type: application/json" -d '{"title":"New Workshop","city":"Almaty","date":"2027-08-12","capacity":70}'
```

Update selected fields:

```bash
curl -X PATCH http://localhost:3000/api/events/event-001 -H "Content-Type: application/json" -d '{"capacity":90}'
```

Delete an event:

```bash
curl -X DELETE http://localhost:3000/api/events/event-001
```

## Data validation

- `title` must be a non-empty string.
- `city` must be a non-empty string.
- `date` must be a valid date in `YYYY-MM-DD` format.
- `capacity` must be a positive integer.
- The server creates `id`, `createdAt` and `updatedAt`.
- Client values for server-generated fields are ignored.

## Data storage

Events are stored in `data/events.json`. The application uses `fs/promises` and asynchronous functions to read and write the file.

## Postman

The Postman collection is available in `postman/assignment1.postman_collection.json`. It contains the API requests and error cases.

## AI usage statement

AI tools were used to assist with project planning, code review and debugging. The code was tested locally.
