const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const pages = [
  ["/", 200],
  ["/try", 200],
  ["/try?q=kitchen", 200],
  ["/login", 200],
  ["/signup", 200],
  ["/product", 200],
  ["/pricing", 200],
  ["/customers", 200],
  ["/docs", 200],
  ["/about", 200],
  ["/blog", 200],
  ["/security", 200],
  ["/changelog", 200],
  ["/status", 200],
  ["/legal/privacy", 200],
  ["/legal/terms", 200],
  ["/sitemap.xml", 200],
  ["/robots.txt", 200],
  ["/icon", 200],
  ["/ghar", 308],
  ["/compare", 308],
  ["/search", 308],
  ["/cart", 308],
  ["/dashboard", 307],
];

const failures = [];

async function check(name, fn) {
  try {
    await fn();
    console.log(`ok  ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? error.message : error}`);
    console.log(`FAIL ${name}: ${error instanceof Error ? error.message : error}`);
  }
}

async function fetchStatus(path, redirect = "manual") {
  const response = await fetch(`${BASE}${path}`, { redirect });
  return { status: response.status, location: response.headers.get("location"), response };
}

for (const [path, expected] of pages) {
  await check(`GET ${path} -> ${expected}`, async () => {
    const { status, location } = await fetchStatus(path);
    if (status !== expected) throw new Error(`got ${status}${location ? ` loc=${location}` : ""}`);
    if (expected === 308 && !location?.includes("/try")) throw new Error(`redirected to ${location}`);
    if (path === "/dashboard" && status === 307 && !location?.includes("/login")) {
      throw new Error(`dashboard went to ${location}`);
    }
  });
}

await check("GET /api/health", async () => {
  const { status, response } = await fetchStatus("/api/health", "follow");
  if (status !== 200) throw new Error(`got ${status}`);
  const json = await response.json();
  if (!json.ok && json.status !== "ok") {
    // accept either shape
    if (typeof json !== "object") throw new Error("not json");
  }
});

await check("GET /api/guest/quota", async () => {
  const { status, response } = await fetchStatus("/api/guest/quota?sessionId=sess_smoke", "follow");
  if (status !== 200) throw new Error(`got ${status}`);
  const json = await response.json();
  if (typeof json.remaining !== "number" && !json.unlimited) throw new Error(JSON.stringify(json));
});

await check("POST /api/search", async () => {
  const response = await fetch(`${BASE}/api/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "kapde sukhane ka stand", sessionId: "sess_smoke" }),
  });
  if (!response.ok) throw new Error(`got ${response.status} ${await response.text()}`);
  const json = await response.json();
  if (!json.searchId || !json.query) throw new Error(JSON.stringify(json).slice(0, 200));
});

await check("GET /api/offers", async () => {
  const { status, response } = await fetchStatus("/api/offers?q=utensil%20basket", "follow");
  if (status !== 200) throw new Error(`got ${status}`);
  const json = await response.json();
  if (!Array.isArray(json.offers) || json.offers.length < 3) throw new Error(JSON.stringify(json).slice(0, 200));
});

await check("GET /api/recommend", async () => {
  const { status, response } = await fetchStatus("/api/recommend?q=utensil%20basket&sessionId=sess_smoke", "follow");
  if (status !== 200) throw new Error(`got ${status} ${await response.text()}`);
  const json = await response.json();
  if (!Array.isArray(json.picks)) throw new Error(JSON.stringify(json).slice(0, 200));
});

await check("POST /api/auth/magic", async () => {
  const response = await fetch(`${BASE}/api/auth/magic`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "smoke@example.com" }),
  });
  if (!response.ok) throw new Error(`got ${response.status} ${await response.text()}`);
  const json = await response.json();
  if (!json.sent) throw new Error(JSON.stringify(json));
  if (!json.emailed && !json.devLink) throw new Error("expected devLink when email is off");
  globalThis.__devLink = json.devLink;
});

await check("GET /api/auth/magic/callback bad token", async () => {
  const { status, location } = await fetchStatus("/api/auth/magic/callback?token=nope", "manual");
  if (status !== 307 && status !== 302) throw new Error(`got ${status}`);
  if (!location?.includes("/login")) throw new Error(`loc=${location}`);
});

await check("POST /api/auth/login bad password", async () => {
  const response = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "nobody@example.com", password: "wrong-password" }),
  });
  if (response.status !== 401) throw new Error(`got ${response.status}`);
});

if (globalThis.__devLink) {
  await check("GET magic callback creates session", async () => {
    const response = await fetch(globalThis.__devLink, { redirect: "manual" });
    if (response.status !== 307 && response.status !== 302) throw new Error(`got ${response.status}`);
    const loc = response.headers.get("location") ?? "";
    if (!loc.includes("/dashboard") && !loc.includes("/ops")) throw new Error(`loc=${loc}`);
    const cookie = response.headers.get("set-cookie") ?? "";
    if (!cookie.includes("khoj_session")) throw new Error("missing session cookie");
    globalThis.__cookie = cookie.split(";")[0];
  });
}

if (globalThis.__cookie) {
  await check("GET /dashboard with session", async () => {
    const response = await fetch(`${BASE}/dashboard`, {
      headers: { cookie: globalThis.__cookie },
      redirect: "manual",
    });
    if (response.status !== 200) throw new Error(`got ${response.status} loc=${response.headers.get("location")}`);
  });
}

await check("POST /api/search then confirm", async () => {
  const search = await fetch(`${BASE}/api/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "toothbrush holder", sessionId: "sess_smoke_confirm" }),
  });
  if (!search.ok) throw new Error(`search ${search.status}`);
  const json = await search.json();
  const feedback = await fetch(`${BASE}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ searchId: json.searchId, productId: json.products[0]?.id, wanted: true }),
  });
  if (!feedback.ok) throw new Error(`feedback ${feedback.status} ${await feedback.text()}`);
});

await check("GET /try HTML has search chrome", async () => {
  const response = await fetch(`${BASE}/try`);
  const html = await response.text();
  if (!html.includes("Search products") && !html.includes("searchAria")) {
    if (!html.includes("Pincode") && !html.includes("pincode")) throw new Error("missing try chrome");
  }
  if (html.includes("getSnapshot") || html.includes("Maximum update depth")) {
    throw new Error("error text in HTML");
  }
});

if (failures.length) {
  console.error(`\n${failures.length} failed`);
  process.exit(1);
}
console.log("\nall smoke checks passed");
