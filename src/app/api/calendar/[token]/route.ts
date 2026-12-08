export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Interview prep and its calendar feed are gone; subscribed calendars get a clear answer instead of a 404.
function gone(withBody: boolean): Response {
  return new Response(withBody ? "This calendar feed has been turned off.\n" : null, {
    status: 410,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function GET(): Response {
  return gone(true);
}

export function HEAD(): Response {
  return gone(false);
}
