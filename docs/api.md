# Backend contracts

The site works without a backend: it serves the seed data in `src/data/availability.seed.ts`
and keeps visit requests on the visitor's device. Set the environment variables below to plug
in live data. No code change is needed if the backend follows these contracts.

## Availability (read)

`AVAILABILITY_API_URL` is fetched server-side with `GET`, at most once a minute
(`AVAILABILITY_API_TOKEN`, if set, is sent as `Authorization: Bearer <token>`).

```json
{
  "updatedAt": "2026-12-08T14:05:00Z",
  "open": [
    { "number": 68, "status": "available" },
    { "number": 139, "status": "soon", "expected": "2027-01-01", "source": "lease-end" }
  ]
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `updatedAt` | ISO 8601 string | Optional. Defaults to the fetch time. |
| `open[].number` | integer 1 to 204 | Unit number. Units not listed are shown as not available. |
| `open[].status` | `"available"` or `"soon"` | Ready now, or opening soon. |
| `open[].expected` | `YYYY-MM-DD` | Optional expected move-in date for `soon` homes. |
| `open[].source` | `"notice"` or `"lease-end"` | Optional. Why the date is expected. |

Send only what renters should see. Do not include resident names, balances or make-ready
status: the response is re-served publicly at `/api/availability`.

Records that fail validation are dropped (`parseAvailability` in `src/lib/availability.ts`).
If the request fails, times out after 5 seconds or returns an unexpected shape, the site
falls back to the seed data and logs the reason.

How it reaches the page:

1. Server components call `getAvailability()`; pages revalidate every 5 minutes.
2. `/api/availability` re-serves the same data, cached for 60 seconds at the edge.
3. The list, map and match finder poll `/api/availability` every minute while the tab is visible.

## Visit and waitlist requests (write)

`POST /api/visits` validates the request (`parseVisitRequest` in `src/lib/visits.ts`). With
`VISITS_WEBHOOK_URL` set, the clean request is forwarded there as JSON
(`VISITS_WEBHOOK_TOKEN`, if set, is sent as a bearer token):

```json
{
  "mode": "visit",
  "plan": "the-oak",
  "unit": 68,
  "kind": "In person",
  "day": "2026-12-10",
  "time": "11:00 AM",
  "name": "Jordan Lee",
  "phone": "210-555-0100",
  "needs": ["Ground-floor home"],
  "receivedAt": "2026-12-08T14:05:00.000Z"
}
```

For `"mode": "waitlist"`, `day` is the preferred move-in date and `time` and `kind` are absent.
Any 2xx response marks the request as delivered. Otherwise the visitor is told to call the office.
