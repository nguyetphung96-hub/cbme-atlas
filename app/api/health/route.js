export async function GET() {
  return Response.json({
    ok: true,
    service: 'cbme-atlas-skeleton',
    time: new Date().toISOString()
  });
}
