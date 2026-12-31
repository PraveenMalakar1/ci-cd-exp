// Run per request, so the commit is read from the running container, not at build time.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok', commit: process.env.COMMIT_SHA ?? 'unknown' });
}
