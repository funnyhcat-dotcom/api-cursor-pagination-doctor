# Cursor pagination

List endpoints use cursor pagination with query parameters `limit`, `cursor`, `starting_after`, or `ending_before` depending on endpoint.

## First page

For the first page, omit cursor/page_token.

```bash
curl 'https://api.example.com/v1/customers?limit=25'
```

## Response shape

```json
{
  "data": [{"id":"cus_123","created_at":"2026-01-01T00:00:00Z"}],
  "next_cursor": "eyJjcmVhdGVkX2F0Ijoi...",
  "has_more": true
}
```

For the next page, pass `next_cursor` until `has_more` is false. Last page behavior returns `has_more: false` and `next_cursor: null`; an empty page returns `data: []`.

```bash
curl 'https://api.example.com/v1/customers?limit=25&cursor=eyJjcmVhdGVkX2F0Ijoi...'
```

Previous page / reverse pagination uses `ending_before`; if an endpoint does not support backward pagination it says not supported.

## Limits and ordering

Default page size is 25, minimum is 1, maximum is 100. Results use stable order by `created_at` descending with `id` as deterministic tie-breaker. Cursors are opaque implementation details; do not parse or construct them.

Filters and sort parameters must remain the same between pages. Changing a filter/query/sort while reusing a cursor returns `invalid_cursor`.

## Mutations and errors

Concurrent inserts/deletes may cause duplicates or missing items unless the endpoint documents snapshot pagination. Invalid cursor returns HTTP 400 `invalid_cursor`; expired cursor returns HTTP 410 `expired_cursor`.

## SDK and performance

```js
for await (const customer of client.customers.list({ limit: 25 })) {
  console.log(customer.id)
}
```

SDKs provide auto-pagination iterators. Cursor pagination is more scalable than offset pagination for large datasets and deep pages because it can use indexes efficiently.
