# api-cursor-pagination-doctor

A zero-dependency CLI that audits API cursor pagination documentation.

It checks request parameters, response shape, first/next/previous page behavior, page-size limits, stable ordering, opaque cursors, filter consistency, final/empty pages, concurrent mutation behavior, invalid/expired cursor errors, curl examples, SDK auto-pagination, and performance notes versus offset pagination.

## Quick start

```bash
npx api-cursor-pagination-doctor docs/pagination.md
```

## Checks

- cursor query parameters
- paginated response shape
- first page behavior
- next page traversal
- previous/reverse pagination
- limit defaults and maximums
- stable ordering and tie-breakers
- opaque cursor warning
- filter/sort consistency
- empty/final page behavior
- insert/delete mutation behavior
- invalid/expired cursor errors
- curl/HTTP examples
- SDK iterator/autopagination
- performance vs offset pagination

## CI

```bash
api-cursor-pagination-doctor docs/pagination.md --min-score 85
```

## License

MIT
