const frontendUrl = (process.env.SMOKE_FRONTEND_URL ?? 'https://oolaui.oolasystems.com').replace(/\/$/, '');
const apiUrl = (process.env.SMOKE_API_URL ?? 'https://oolaui-api.oolasystems.com').replace(/\/$/, '');

async function check(label, url, init) {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`${label} failed: HTTP ${response.status} ${response.statusText}`);
  }
  return response;
}

try {
  const frontend = await check('Frontend', frontendUrl);
  const html = await frontend.text();
  if (!html.includes('<div') && !html.includes('<main')) {
    throw new Error('Frontend returned HTTP success but did not look like an HTML application.');
  }

  const health = await check('API health', `${apiUrl}/api/v1/health`);
  const payload = await health.json();
  if (payload.status !== 'ok' || payload.service !== 'oolaui-api') {
    throw new Error('API health response did not match the expected service contract.');
  }

  const preflight = await fetch(`${apiUrl}/api/v1/health`, {
    method: 'OPTIONS',
    headers: {
      Origin: frontendUrl,
      'Access-Control-Request-Method': 'GET',
      'Access-Control-Request-Headers': 'authorization,content-type',
    },
  });
  if (!preflight.ok || preflight.headers.get('access-control-allow-origin') !== frontendUrl) {
    throw new Error(`API CORS preflight failed: HTTP ${preflight.status}.`);
  }

  console.log('Production smoke checks passed: frontend, API health and CORS.');
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
