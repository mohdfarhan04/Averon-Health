// Keep the contact service address server-side and reuse its Sheets integration.
export async function POST(request) {
  const data = await request.json().catch(() => null);
  const optional = ['lastName', 'phone', 'specialty', 'size', 'message'];
  const fields = ['firstName', 'practice', 'service', 'email', ...optional];
  for (const key of optional) {
    if (data && typeof data === 'object' && data[key] == null) data[key] = '';
  }
  if (!fields.every(key => typeof data?.[key] === 'string' && data[key].length <= (key === 'message' ? 500 : 254) &&
    (optional.includes(key) || data[key].trim())) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ success: false }, { status: 400 });
  }

  try {
    const url = process.env.AVERON_CONTACT_URL || 'http://127.0.0.1:3000/api/contact';
    if (new URL(url).origin === new URL(request.url).origin || request.headers.has('x-averon-forwarded')) {
      throw new Error('Contact service must be separate');
    }
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Averon-Forwarded': '1' },
      body: JSON.stringify(Object.fromEntries(fields.map(key => [key, data[key].trim()]))),
      signal: AbortSignal.timeout(15000),
      redirect: 'error',
    });
    if (!response.ok) {
      return Response.json({ success: false }, { status: [400, 429].includes(response.status) ? response.status : 502 });
    }
    const { success } = await response.json();
    if (success === true) return Response.json({ success: true });
  } catch {
    // Do not expose contact details or upstream errors.
  }
  return Response.json({ success: false }, { status: 503 });
}
