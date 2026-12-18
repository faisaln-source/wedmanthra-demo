// GitHub login helper for the admin panel (Decap CMS), run as a free Cloudflare Worker.
// Settings (Worker > Settings > Variables): GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (as a secret),
// and SITE_ORIGIN, the site's address without a path, e.g. https://faisaln-source.github.io
// The token only reaches a page on SITE_ORIGIN, and GitHub itself decides who may save to the repo.

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === '/auth') {
      const state = crypto.randomUUID();
      const gh = new URL('https://github.com/login/oauth/authorize');
      gh.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      gh.searchParams.set('redirect_uri', url.origin + '/callback');
      gh.searchParams.set('scope', 'public_repo');
      gh.searchParams.set('state', state);
      return new Response(null, {
        status: 302,
        headers: {
          Location: gh.toString(),
          'Set-Cookie': `oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
        },
      });
    }

    if (url.pathname === '/callback') {
      const cookie = (req.headers.get('Cookie') || '').match(/oauth_state=([^;]+)/);
      if (!cookie || cookie[1] !== url.searchParams.get('state')) {
        return page('error', { message: 'Login expired. Close this window and try again.' }, env);
      }
      const res = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code: url.searchParams.get('code'),
        }),
      });
      const data = await res.json();
      if (!data.access_token) {
        return page('error', { message: data.error_description || 'GitHub login failed.' }, env);
      }
      return page('success', { token: data.access_token, provider: 'github' }, env);
    }

    return new Response('Not found', { status: 404 });
  },
};

// Hands the result back to the admin window, using the message format Decap CMS expects.
function page(status, content, env) {
  const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`);
  const origin = JSON.stringify(env.SITE_ORIGIN);
  const html = `<!doctype html><meta charset="utf-8"><body><script>
  (function () {
    function receive(e) {
      if (e.origin !== ${origin}) return;
      window.opener.postMessage(${msg}, e.origin);
      window.removeEventListener('message', receive);
      setTimeout(function () { window.close(); }, 300);
    }
    window.addEventListener('message', receive);
    window.opener.postMessage('authorizing:github', ${origin});
  })();
  </script>Finishing login…</body>`;
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'oauth_state=; Path=/; Max-Age=0' },
  });
}
