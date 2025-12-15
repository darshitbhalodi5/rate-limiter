# Rate Limiter POC

This project shows a simple way to limit how many requests someone can make in a set amount of time. It is meant to be easy to understand for beginners while still covering the knobs advanced users expect.

## What this covers

- The basic idea: slow down or block extra requests to keep a service healthy.
- Key settings in plain language:
  - Limit: how many requests are allowed.
  - Window: how long we count those requests (e.g., per minute).
  - Key: who we count against (e.g., per IP address or per user).
- Typical responses:
  - Under the limit: request is allowed.
  - Over the limit: request is blocked with HTTP 429 (Too Many Requests).

## How it works (example flow)

1. Pick a limit and window (e.g., 100 requests every 15 minutes per IP).
2. For each request, look up that IP’s current count in a fast store (memory, Redis, etc.).
3. If the count is below the limit, allow the request and increase the count.
4. If the count is at or above the limit, block the request with HTTP 429 and include `Retry-After` to say when to try again.

## Notes and tips

- Handling bursts smoothly: token bucket or leaky bucket can spread traffic more evenly.
- Performance: use atomic increments in your store instead of locks.
- Memory: expire counters when their window ends so they do not grow forever.
