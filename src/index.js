export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Save a new count (Password Protected)
    if (url.pathname === "/api/increment" && request.method === "POST") {
      const pass = request.headers.get("X-Password") || "";
      if (!env.ADMIN_PASSWORD || pass !== env.ADMIN_PASSWORD) {
        return new Response("Wrong password", { status: 401 });
      }
      const current = Number((await env.MY_DB?.get("count")) || 0);
      const next = current + 1;
      await env.MY_DB?.put("count", String(next));
      return new Response(String(next));
    }

    // 2. Load the current count (Public for anyone to see)
    const count = (await env.MY_DB?.get("count")) || "0";
    const hasDB = Boolean(env.MY_DB);

    return new Response(`<!doctype html>
<html>
<body style="font-family:sans-serif;max-width:400px;margin:40px auto;text-align:center">
  <h1>Public Count: <span id="num">${count}</span></h1>
  <p style="color:gray">${hasDB ? "Database connected" : "No database connected yet"}</p>
  <button id="btn" style="padding:12px 20px;font-size:16px">🔒 Unlock &amp; Add +1</button>
  <script>
    document.getElementById('btn').onclick = async () => {
      const pass = prompt("Enter your password:");
      if (!pass) return;
      const res = await fetch('/api/increment', {
        method: 'POST',
        headers: { 'X-Password': pass }
      });
      if (res.ok) {
        document.getElementById('num').textContent = await res.text();
      } else {
        alert("Wrong password (or ADMIN_PASSWORD not set yet)");
      }
    };
  </script>
</body>
</html>`, { headers: { "Content-Type": "text/html;charset=UTF-8" } });
  }
};

