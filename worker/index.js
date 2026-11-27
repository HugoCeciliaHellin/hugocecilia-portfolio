// Cloudflare Worker in front of the static assets.
// - www.hugocecilia.com/* -> 301 https://hugocecilia.com/*
// - everything else is served from ./dist (with 404.html as fallback)
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.hugocecilia.com') {
      url.hostname = 'hugocecilia.com';
      return Response.redirect(url.toString(), 301);
    }
    const response = await env.ASSETS.fetch(request);
    // Light security headers on every response.
    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('X-Frame-Options', 'DENY');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (url.pathname.startsWith('/_astro/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
